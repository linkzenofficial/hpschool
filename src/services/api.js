import { ENV } from '../config/env';

export class ApiError extends Error {
  constructor(message, { statusCode = 500, fieldErrors = null, raw = null } = {}) {
    super(message || 'An unexpected error occurred.');
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
    this.raw = raw;
  }
}

// ============================================================================
// PART 1: LOCAL-ONLY STATIC CMS LOADER (/cms-sync/bundle.json via sync.php)
// Zero ERP backend hits and zero backend fallback for static sections.
// ============================================================================

let localBundlePromise = null;
let cachedLocalBundleState = null;

function configureWindowSdk() {
  if (typeof window !== 'undefined' && window.NextValleyCMS?.configure) {
    window.NextValleyCMS.configure({
      tenantId: ENV.TENANT_ID,
      localBasePath: ENV.CMS_LOCAL_BASE_PATH,
      liveApiBase: ENV.API_BASE_URL,
    });
  }
}

configureWindowSdk();

async function fetchLocalBundleDirect() {
  const localUrl = `${ENV.CMS_LOCAL_BASE_PATH}/bundle.json`;
  const resp = await fetch(localUrl, {
    headers: { Accept: 'application/json' },
    cache: 'no-cache',
  });

  if (!resp.ok) {
    return { synced: false, bundle: null };
  }

  const contentType = (resp.headers.get('content-type') || '').toLowerCase();
  const rawText = await resp.text();
  if (!rawText || (!contentType.includes('application/json') && rawText.trim().startsWith('<'))) {
    return { synced: false, bundle: null };
  }

  const parsed = JSON.parse(rawText);
  if (!parsed || typeof parsed !== 'object' || !parsed.sections || typeof parsed.sections !== 'object') {
    return { synced: false, bundle: null };
  }

  return { synced: true, bundle: parsed };
}

export async function loadLocalBundle(force = false) {
  if (!force && cachedLocalBundleState) {
    return cachedLocalBundleState;
  }
  if (!force && localBundlePromise) {
    return localBundlePromise;
  }

  localBundlePromise = (async () => {
    try {
      let state = null;
      if (typeof window !== 'undefined' && window.NextValleyCMS?.loadBundle) {
        try {
          const sdkBundle = await window.NextValleyCMS.loadBundle(force);
          if (sdkBundle && typeof sdkBundle === 'object' && sdkBundle.sections) {
            state = { synced: true, bundle: sdkBundle };
          }
        } catch {
          state = null;
        }
      }

      if (!state) {
        state = await fetchLocalBundleDirect();
      }

      cachedLocalBundleState = state;
      return state;
    } catch {
      const unsynced = { synced: false, bundle: null };
      cachedLocalBundleState = unsynced;
      return unsynced;
    } finally {
      localBundlePromise = null;
    }
  })();

  return localBundlePromise;
}

async function getLocalSection(sectionName) {
  const { synced, bundle } = await loadLocalBundle(false);
  if (!synced || !bundle?.sections) {
    return { synced: false, data: null };
  }
  const data = bundle.sections[sectionName];
  return {
    synced: true,
    data: data !== undefined ? data : null,
  };
}

// ============================================================================
// PART 2: LIVE DYNAMIC ERP BACKEND CLIENT (6 ENDPOINTS ONLY)
// ============================================================================

function buildLiveUrl(path, params = {}) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${ENV.API_BASE_URL}${cleanPath}`);

  const mergedParams = {
    tenant_id: ENV.TENANT_ID,
    ...params,
  };

  Object.entries(mergedParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  return url.toString();
}

function extractFieldErrors(payload) {
  if (!payload || typeof payload !== 'object') return null;

  const candidates = [
    payload.errors,
    payload.field_errors,
    payload.validation_errors,
    payload.data?.errors,
    payload.data?.field_errors,
  ];

  for (const candidate of candidates) {
    if (candidate && typeof candidate === 'object' && !Array.isArray(candidate)) {
      const normalized = {};
      Object.entries(candidate).forEach(([key, val]) => {
        if (Array.isArray(val)) {
          normalized[key] = val.join(' ');
        } else if (typeof val === 'string') {
          normalized[key] = val;
        } else if (val && typeof val === 'object' && val.message) {
          normalized[key] = val.message;
        }
      });
      if (Object.keys(normalized).length > 0) {
        return normalized;
      }
    }
  }

  return null;
}

function isEnvelopeSuccess(payload) {
  if (!payload || typeof payload !== 'object') return false;
  return payload.success === true || payload.status === 'success';
}

async function liveRequest(path, { method = 'GET', params = {}, body = null, signal } = {}) {
  const url = buildLiveUrl(path, params);
  const headers = {
    Accept: 'application/json',
  };

  const options = {
    method,
    headers,
    signal,
  };

  if (body !== null && method !== 'GET') {
    if (body instanceof FormData) {
      if (!body.has('tenant_id')) {
        body.append('tenant_id', String(ENV.TENANT_ID));
      }
      options.body = body;
    } else {
      headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify({
        tenant_id: ENV.TENANT_ID,
        ...body,
      });
    }
  }

  let response;
  let json = null;

  try {
    response = await fetch(url, options);
  } catch (networkErr) {
    if (networkErr.name === 'AbortError') {
      throw networkErr;
    }
    throw new ApiError(
      'Unable to reach the school server. Please check your internet connection and try again.',
      { statusCode: 0, raw: networkErr }
    );
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      json = await response.json();
    } catch {
      json = null;
    }
  } else {
    const text = await response.text();
    try {
      json = JSON.parse(text);
    } catch {
      json = text ? { message: text } : null;
    }
  }

  if (!response.ok || !isEnvelopeSuccess(json)) {
    const message =
      json?.message ||
      (response.status >= 500
        ? 'The server encountered an error while processing your request.'
        : `Request failed with status ${response.status}.`);
    const fieldErrors = extractFieldErrors(json);
    throw new ApiError(message, {
      statusCode: response.status,
      fieldErrors,
      raw: json,
    });
  }

  return json;
}

export const api = {
  // --------------------------------------------------------------------------
  // LOCAL STATIC CMS SECTIONS (13 SECTIONS — /cms-sync/bundle.json ONLY)
  // --------------------------------------------------------------------------
  loadLocalBundle,

  async getBundleMeta() {
    const { synced, bundle } = await loadLocalBundle(false);
    return synced ? bundle?.meta || {} : null;
  },

  // 1. Hero Sliders
  async getSliders() {
    const { data } = await getLocalSection('slider');
    return Array.isArray(data) ? data : [];
  },

  // 2. Notifications & Events
  async getNews() {
    const { data } = await getLocalSection('news');
    return Array.isArray(data) ? data : [];
  },

  // 3. Photo & Video Gallery
  async getGallery() {
    const { data } = await getLocalSection('gallery');
    return Array.isArray(data) ? data : [];
  },

  // 4. Testimonials
  async getTestimonials() {
    const { data } = await getLocalSection('testimonial');
    return Array.isArray(data) ? data : [];
  },

  // 5. FAQs
  async getFaqs() {
    const { data } = await getLocalSection('faq');
    return Array.isArray(data) ? data : [];
  },

  // 6. Academic Results
  async getAcademicResults() {
    const { data } = await getLocalSection('academic_results');
    const list = Array.isArray(data) ? data : [];
    return [...list].sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999));
  },

  // 7. Principal Section
  async getPrincipal() {
    const { data } = await getLocalSection('principal');
    return data ?? null;
  },

  // 8. Management Committee
  async getManagementCommittee() {
    const { data } = await getLocalSection('management_committee');
    const list = Array.isArray(data) ? data : [];
    return [...list].sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999));
  },

  // 9. Contact & Map
  async getContact() {
    const { data } = await getLocalSection('contact');
    return data ?? null;
  },

  // 10. Admission Meta (classes, categories, student_fields, custom_fields, fee_elements)
  async getAdmissionMeta() {
    const { data } = await getLocalSection('admission');
    return data ?? null;
  },

  // 11. Teachers & All Staff Directory (local lookup)
  async getTeachers() {
    const { data } = await getLocalSection('teachers');
    return {
      page_settings: data?.page_settings ?? null,
      roles: Array.isArray(data?.roles) ? data.roles : [],
      teachers: Array.isArray(data?.teachers) ? data.teachers : [],
    };
  },

  async getTeacherById(id) {
    const { teachers } = await this.getTeachers();
    return teachers.find((t) => Number(t.id) === Number(id)) || null;
  },

  // 12. Teacher Departments
  async getTeacherDepartments() {
    const { data } = await getLocalSection('teacher_departments');
    return Array.isArray(data) ? data : [];
  },

  // 13. Admit Card Exams List
  async getAdmitCardExams() {
    const { data } = await getLocalSection('admit_card_exams');
    return Array.isArray(data) ? data : [];
  },

  // --------------------------------------------------------------------------
  // LIVE DYNAMIC ERP ENDPOINTS (6 ENDPOINTS ONLY)
  // --------------------------------------------------------------------------

  // 1. [POST] Submit Admission
  async submitAdmission(payload) {
    let body;
    if (payload instanceof FormData) {
      body = payload;
    } else {
      const hasFiles = Object.values(payload || {}).some(
        (val) => typeof File !== 'undefined' && val instanceof File
      );
      if (hasFiles) {
        const formData = new FormData();
        formData.append('tenant_id', String(ENV.TENANT_ID));
        Object.entries(payload).forEach(([key, value]) => {
          if (value === undefined || value === null || value === '') return;
          formData.append(key, value);
        });
        body = formData;
      } else {
        body = payload;
      }
    }

    return liveRequest('/submit_admission', {
      method: 'POST',
      body,
    });
  },

  // 2. [GET] Check Admission Status
  async getAdmissionStatus(referenceNo, signal) {
    const res = await liveRequest('/admission_status', {
      params: { reference_no: referenceNo.trim() },
      signal,
    });
    return res.data ?? null;
  },

  // 3. [POST] Student Admit Card Lookup
  async lookupAdmitCard({ roll_no, register_no, exam_id }) {
    const res = await liveRequest('/admit_card', {
      method: 'POST',
      body: {
        roll_no: roll_no || register_no,
        register_no: register_no || roll_no,
        exam_id,
        tenant_id: ENV.TENANT_ID,
      },
    });
    return res.data ?? null;
  },

  // 4. [GET] Student Exams List
  async getStudentExams({ register_no, session_id }, signal) {
    const res = await liveRequest('/student_exams', {
      params: {
        register_no: register_no.trim(),
        session_id,
      },
      signal,
    });
    return res.data ?? null;
  },

  // 5. [GET] Student Marksheet Portal
  async getMarksheet({ register_no, exam_id, session_id, format = 'json' }, signal) {
    const res = await liveRequest('/marksheet', {
      params: {
        register_no: register_no.trim(),
        exam_id,
        session_id,
        format,
      },
      signal,
    });
    return res.data ?? null;
  },

  // 6. [GET] Download Marksheet PDF
  getMarksheetPdfUrl({ register_no, exam_id, session_id }) {
    return buildLiveUrl('/download_marksheet_pdf', {
      register_no: register_no.trim(),
      exam_id,
      session_id,
    });
  },

  async downloadMarksheetPdf({ register_no, exam_id, session_id }) {
    const url = this.getMarksheetPdfUrl({ register_no, exam_id, session_id });
    let response;
    try {
      response = await fetch(url, { method: 'GET' });
    } catch (networkErr) {
      throw new ApiError(
        'Unable to reach the server to download the PDF. Please try again.',
        { statusCode: 0, raw: networkErr }
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (!response.ok || contentType.includes('application/json')) {
      let json = null;
      try {
        json = await response.json();
      } catch {
        json = null;
      }
      throw new ApiError(
        json?.message || `Failed to download marksheet PDF (HTTP ${response.status}).`,
        {
          statusCode: response.status,
          fieldErrors: extractFieldErrors(json),
          raw: json,
        }
      );
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `Marksheet-${register_no.trim()}${exam_id ? `-Exam-${exam_id}` : ''}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
  },
};
