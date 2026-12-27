import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Download,
  FileCheck,
  Upload,
  CheckCircle2,
  Copy,
  ClipboardCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { ENV } from '../config/env';
import { sanitizeHtml } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { SkeletonGrid, ErrorState, SyncPendingState } from '../components/ui/FeedbackStates';

const FALLBACK_STUDENT_FIELDS = [
  { name: 'class_id', label: 'Class', field_type: 'select', section: 'academic', status: 1, required: 1 },
  { name: 'section_id', label: 'Section', field_type: 'select', section: 'academic', status: 1, required: 0 },
  { name: 'category', label: 'Category', field_type: 'select', section: 'academic', status: 1, required: 0 },
  { name: 'first_name', label: 'First Name', field_type: 'text', section: 'student', status: 1, required: 1 },
  { name: 'last_name', label: 'Last Name', field_type: 'text', section: 'student', status: 1, required: 0 },
  {
    name: 'gender',
    label: 'Gender',
    field_type: 'select',
    section: 'student',
    status: 1,
    required: 0,
    options: ['Male', 'Female', 'Other'],
  },
  { name: 'birthday', label: 'Date of Birth', field_type: 'date', section: 'student', status: 1, required: 0 },
  { name: 'student_mobile_no', label: 'Student Mobile No.', field_type: 'tel', section: 'student', status: 1, required: 0 },
  { name: 'student_email', label: 'Student Email', field_type: 'email', section: 'student', status: 1, required: 0 },
  { name: 'guardian_name', label: 'Guardian Name', field_type: 'text', section: 'guardian', status: 1, required: 0 },
  { name: 'guardian_mobile_no', label: 'Guardian Mobile No.', field_type: 'tel', section: 'guardian', status: 1, required: 0 },
  { name: 'student_photo', label: 'Student Photo', field_type: 'file', section: 'documents', status: 1, required: 0 },
  { name: 'guardian_photo', label: 'Guardian Photo', field_type: 'file', section: 'documents', status: 1, required: 0 },
  { name: 'upload_documents', label: 'Upload Documents', field_type: 'file', section: 'documents', status: 1, required: 0 },
];

const SECTION_TITLES = {
  academic: 'Academic Details',
  student: 'Student Information',
  guardian: 'Parent / Guardian Details',
  documents: 'Photos & Documents',
};

function formatFieldLabel(raw) {
  return String(raw || '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getColSpanClass(bsColumn) {
  const col = Number(bsColumn);
  if (col >= 10) return 'sm:col-span-2';
  return 'sm:col-span-1';
}

function FeeElementsDisplay({ feeElements }) {
  if (!feeElements) return null;

  if (Array.isArray(feeElements)) {
    if (feeElements.length === 0) return null;
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-navy-900 text-white">
            <tr>
              <th className="px-4 py-3 text-left font-bold text-xs uppercase tracking-wider">
                Fee Component
              </th>
              <th className="px-4 py-3 text-right font-bold text-xs uppercase tracking-wider">
                Amount / Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {feeElements.map((item, idx) => {
              const label =
                typeof item === 'string'
                  ? item
                  : item.title || item.name || item.fee_head || item.label || `Fee Item ${idx + 1}`;
              const amount =
                typeof item === 'object'
                  ? item.amount ?? item.fee ?? item.value ?? item.description ?? '—'
                  : '—';
              return (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-navy-950">{label}</td>
                  <td className="px-4 py-3 text-right font-semibold text-royal-800">{amount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  if (typeof feeElements === 'string') {
    return (
      <div
        className="prose prose-sm max-w-none text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(feeElements) }}
      />
    );
  }

  return null;
}

export default function AdmissionPage() {
  const { showToast, bundleSynced } = useSchool();
  const [meta, setMeta] = useState(null);
  const [loadingMeta, setLoadingMeta] = useState(true);

  const [formValues, setFormValues] = useState({});
  const [groupValues, setGroupValues] = useState({});
  const [customValues, setCustomValues] = useState({});
  const [fileValues, setFileValues] = useState({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submissionResult, setSubmissionResult] = useState(null);

  useSeo({
    title: 'Online Admission',
    pageTitle: meta?.page_title,
    description: 'Submit an online admission application for Horizon Public School.',
  });

  const loadAdmissionMeta = useCallback(async () => {
    try {
      setLoadingMeta(true);
      const data = await api.getAdmissionMeta();
      setMeta(data);

      // Initialize custom_fields defaults
      if (Array.isArray(data?.custom_fields)) {
        const defaults = {};
        data.custom_fields.forEach((cf) => {
          if (Number(cf.status) === 1 && cf.default_value !== undefined && cf.default_value !== null) {
            defaults[String(cf.id)] = String(cf.default_value);
          }
        });
        setCustomValues(defaults);
      }
    } finally {
      setLoadingMeta(false);
    }
  }, []);

  useEffect(() => {
    loadAdmissionMeta();
  }, [loadAdmissionMeta]);

  const classes = useMemo(() => (Array.isArray(meta?.classes) ? meta.classes : []), [meta]);
  const categories = useMemo(() => (Array.isArray(meta?.categories) ? meta.categories : []), [meta]);

  const activeStudentFields = useMemo(() => {
    const raw = Array.isArray(meta?.student_fields) && meta.student_fields.length > 0
      ? meta.student_fields
      : FALLBACK_STUDENT_FIELDS;
    return raw.filter((f) => Number(f.status) === 1);
  }, [meta]);

  const activeCustomFields = useMemo(() => {
    if (!Array.isArray(meta?.custom_fields)) return [];
    return meta.custom_fields
      .filter((f) => Number(f.status) === 1)
      .sort((a, b) => Number(a.field_order ?? 999) - Number(b.field_order ?? 999));
  }, [meta]);

  const groupedStudentFields = useMemo(() => {
    const groups = {};
    const order = ['academic', 'student', 'guardian', 'documents'];
    activeStudentFields.forEach((field) => {
      const sec = (field.section || 'student').toLowerCase();
      if (!groups[sec]) groups[sec] = [];
      groups[sec].push(field);
    });
    const sortedKeys = [
      ...order.filter((k) => groups[k]?.length > 0),
      ...Object.keys(groups).filter((k) => !order.includes(k)),
    ];
    return sortedKeys.map((key) => ({
      key,
      title: SECTION_TITLES[key] || formatFieldLabel(key),
      fields: groups[key],
    }));
  }, [activeStudentFields]);

  const selectedClassId = formValues.class_id || '';
  const availableSections = useMemo(() => {
    if (!selectedClassId) return [];
    const matched = classes.find((c) => String(c.id) === String(selectedClassId));
    return Array.isArray(matched?.sections) ? matched.sections : [];
  }, [classes, selectedClassId]);

  const clearError = (key) => {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'class_id') {
        next.section = '';
        next.section_id = '';
      }
      return next;
    });
    clearError(name);
  };

  const handleGroupSubFieldChange = (groupName, subKey, value) => {
    setGroupValues((prev) => ({
      ...prev,
      [groupName]: {
        ...(prev[groupName] || {}),
        [subKey]: value,
      },
    }));
    clearError(`${groupName}.${subKey}`);
  };

  const handleCustomFieldChange = (fieldId, value) => {
    setCustomValues((prev) => ({ ...prev, [String(fieldId)]: value }));
    clearError(`custom_${fieldId}`);
  };

  const handleFileChange = (name, fileList) => {
    const file = fileList && fileList[0] ? fileList[0] : null;
    setFileValues((prev) => ({ ...prev, [name]: file }));
    clearError(name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    const localErrors = {};

    // Validate required visible student_fields
    activeStudentFields.forEach((field) => {
      if (Number(field.required) !== 1) return;
      if (field.field_type === 'file') {
        if (!fileValues[field.name]) {
          localErrors[field.name] = `${field.label || formatFieldLabel(field.name)} is required.`;
        }
      } else if (field.field_type === 'group') {
        const subVals = groupValues[field.name] || {};
        const hasAny = Object.values(subVals).some((v) => String(v || '').trim() !== '');
        if (!hasAny) {
          localErrors[field.name] = `${field.label || formatFieldLabel(field.name)} is required.`;
        }
      } else if (!String(formValues[field.name] || '').trim()) {
        localErrors[field.name] = `${field.label || formatFieldLabel(field.name)} is required.`;
      }
    });

    // Always ensure first_name & class_id are validated for live API contract
    if (!String(formValues.first_name || '').trim() && !localErrors.first_name) {
      localErrors.first_name = 'First name is required.';
    }
    if (!String(formValues.class_id || '').trim() && !localErrors.class_id) {
      localErrors.class_id = 'Class is required.';
    }

    // Validate required custom_fields
    activeCustomFields.forEach((cf) => {
      if (Number(cf.required) !== 1) return;
      const val = customValues[String(cf.id)];
      if (!String(val || '').trim()) {
        const label = cf.label || cf.field_label || cf.name || 'This field';
        localErrors[`custom_${cf.id}`] = `${label} is required.`;
      }
    });

    if ((meta?.terms_conditions_description || meta?.terms_conditions_title) && !acceptedTerms) {
      localErrors.terms = 'Please accept the terms and conditions before submitting.';
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setSubmitError({ message: 'Please complete the required fields highlighted below.' });
      return;
    }

    try {
      setSubmitting(true);
      setFieldErrors({});

      const hasFiles = Object.values(fileValues).some(Boolean);
      const hasCustom = Object.keys(customValues).length > 0;
      const hasGroup = Object.keys(groupValues).length > 0;

      let payload;
      if (hasFiles || hasCustom || hasGroup) {
        const fd = new FormData();
        fd.append('tenant_id', String(ENV.TENANT_ID));

        Object.entries(formValues).forEach(([key, val]) => {
          if (val !== undefined && val !== null && String(val).trim() !== '') {
            fd.append(key, String(val).trim());
          }
        });

        // Ensure section_id & section stay aligned for backend compatibility
        const secVal = formValues.section_id || formValues.section;
        if (secVal) {
          if (!fd.has('section_id')) fd.append('section_id', String(secVal));
          if (!fd.has('section')) fd.append('section', String(secVal));
        }

        const catVal = formValues.category || formValues.category_id;
        if (catVal) {
          if (!fd.has('category')) fd.append('category', String(catVal));
          if (!fd.has('category_id')) fd.append('category_id', String(catVal));
        }

        Object.entries(groupValues).forEach(([groupName, subObj]) => {
          Object.entries(subObj || {}).forEach(([subKey, subVal]) => {
            if (subVal !== undefined && subVal !== null && String(subVal).trim() !== '') {
              fd.append(`${groupName}[${subKey}]`, String(subVal).trim());
            }
          });
        });

        Object.entries(customValues).forEach(([cfId, cfVal]) => {
          if (cfVal !== undefined && cfVal !== null && String(cfVal).trim() !== '') {
            fd.append(`custom_fields[student][${cfId}]`, String(cfVal).trim());
          }
        });

        Object.entries(fileValues).forEach(([key, file]) => {
          if (file) {
            fd.append(key, file);
          }
        });

        payload = fd;
      } else {
        const cleanJson = { ...formValues };
        const secVal = formValues.section_id || formValues.section;
        if (secVal) {
          cleanJson.section_id = secVal;
          cleanJson.section = secVal;
        }
        const catVal = formValues.category || formValues.category_id;
        if (catVal) {
          cleanJson.category = catVal;
          cleanJson.category_id = catVal;
        }
        payload = cleanJson;
      }

      const res = await api.submitAdmission(payload);
      setSubmissionResult(res.data || res);
      showToast(res.message || 'Admission application submitted successfully!', 'success');
      setFormValues({});
      setGroupValues({});
      setFileValues({});
      setAcceptedTerms(false);
    } catch (err) {
      setSubmitError({
        message: err.message,
        fieldErrors: err.fieldErrors || null,
      });
      if (err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      }
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const copyReferenceNo = async (refNo) => {
    try {
      await navigator.clipboard.writeText(refNo);
      showToast('Reference number copied to clipboard.', 'success');
    } catch {
      showToast(`Reference Number: ${refNo}`, 'info');
    }
  };

  const renderStudentField = (field) => {
    const name = field.name;
    const label = field.label || formatFieldLabel(name);
    const isRequired = Number(field.required) === 1;
    const value = formValues[name] || '';
    const err = fieldErrors[name];

    // Special handling: class_id -> admission.classes
    if (name === 'class_id') {
      return (
        <div key={field.id ?? name}>
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <select
            name={name}
            required={isRequired}
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          >
            <option value="">Select {label}</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // Special handling: section / section_id -> selectedClass.sections
    if (name === 'section' || name === 'section_id') {
      return (
        <div key={field.id ?? name}>
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <select
            name={name}
            required={isRequired}
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            disabled={!selectedClassId || availableSections.length === 0}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          >
            <option value="">
              {!selectedClassId
                ? 'Select class first'
                : availableSections.length === 0
                ? 'No sections available'
                : `Select ${label}`}
            </option>
            {availableSections.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {sec.name}
              </option>
            ))}
          </select>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // Special handling: category / category_id -> admission.categories
    if (name === 'category' || name === 'category_id') {
      const catOptions =
        categories.length > 0
          ? categories.map((c) => ({ value: c.id, text: c.name }))
          : (field.options || []).map((opt) => ({ value: opt, text: opt }));

      return (
        <div key={field.id ?? name}>
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <select
            name={name}
            required={isRequired}
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          >
            <option value="">Select {label}</option>
            {catOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.text}
              </option>
            ))}
          </select>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // File upload
    if (field.field_type === 'file') {
      const accept = name.includes('photo') ? 'image/*' : '.pdf,image/*';
      const selectedFile = fileValues[name];
      return (
        <div key={field.id ?? name} className="sm:col-span-2">
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <label
            className={`flex items-center justify-between gap-3 rounded-xl border border-dashed p-3.5 cursor-pointer transition ${
              err
                ? 'border-rose-400 bg-rose-50/40'
                : 'border-slate-300 hover:border-gold-500 bg-slate-50/70'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {selectedFile ? (
                <FileCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              ) : (
                <Upload className="w-4 h-4 text-gold-600 flex-shrink-0" />
              )}
              <span className="text-xs font-medium text-slate-700 truncate">
                {selectedFile ? selectedFile.name : `Upload ${label}`}
              </span>
            </div>
            <span className="text-[11px] font-bold text-navy-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200 flex-shrink-0">
              Browse
            </span>
            <input
              type="file"
              name={name}
              accept={accept}
              onChange={(e) => handleFileChange(name, e.target.files)}
              className="sr-only"
            />
          </label>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // Group field (e.g. previous_school_details with sub_fields)
    if (field.field_type === 'group') {
      const subFields = Array.isArray(field.sub_fields) ? field.sub_fields : [];
      return (
        <div
          key={field.id ?? name}
          className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
        >
          <div className="text-xs font-bold uppercase tracking-wider text-navy-900">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {subFields.map((subKey) => (
              <div key={subKey}>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  {formatFieldLabel(subKey)}
                </label>
                <input
                  type="text"
                  name={`${name}[${subKey}]`}
                  value={groupValues[name]?.[subKey] || ''}
                  onChange={(e) => handleGroupSubFieldChange(name, subKey, e.target.value)}
                  placeholder={`Enter ${formatFieldLabel(subKey).toLowerCase()}`}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            ))}
          </div>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // Select field
    if (field.field_type === 'select') {
      const options = Array.isArray(field.options) ? field.options : [];
      return (
        <div key={field.id ?? name}>
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <select
            name={name}
            required={isRequired}
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          >
            <option value="">Select {label}</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // Textarea field
    if (field.field_type === 'textarea') {
      return (
        <div key={field.id ?? name} className="sm:col-span-2">
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <textarea
            name={name}
            rows={3}
            required={isRequired}
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            placeholder={`Enter ${label.toLowerCase()}`}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          />
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    // Standard text/date/email/tel input
    const inputType = ['date', 'email', 'tel', 'number'].includes(field.field_type)
      ? field.field_type
      : 'text';

    return (
      <div key={field.id ?? name}>
        <label className="block text-xs font-bold text-navy-900 mb-1.5">
          {label} {isRequired && <span className="text-rose-600">*</span>}
        </label>
        <input
          type={inputType}
          name={name}
          required={isRequired}
          value={value}
          onChange={(e) => handleFieldChange(name, e.target.value)}
          placeholder={inputType === 'date' ? undefined : `Enter ${label.toLowerCase()}`}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
            err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
          }`}
        />
        {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
      </div>
    );
  };

  const renderCustomField = (cf) => {
    const idStr = String(cf.id);
    const label = cf.label || cf.field_label || cf.name || `Field ${idStr}`;
    const isRequired = Number(cf.required) === 1;
    const value = customValues[idStr] ?? '';
    const err = fieldErrors[`custom_${idStr}`];
    const spanClass = getColSpanClass(cf.bs_column);
    const inputName = `custom_fields[student][${idStr}]`;
    const fType = String(cf.field_type || 'text').toLowerCase();

    if (fType === 'select' || fType === 'dropdown') {
      const options = Array.isArray(cf.options) ? cf.options : [];
      return (
        <div key={idStr} className={spanClass}>
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <select
            name={inputName}
            required={isRequired}
            value={value}
            onChange={(e) => handleCustomFieldChange(idStr, e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          >
            <option value="">Select {label}</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    if (fType === 'textarea') {
      return (
        <div key={idStr} className="sm:col-span-2">
          <label className="block text-xs font-bold text-navy-900 mb-1.5">
            {label} {isRequired && <span className="text-rose-600">*</span>}
          </label>
          <textarea
            name={inputName}
            rows={3}
            required={isRequired}
            value={value}
            onChange={(e) => handleCustomFieldChange(idStr, e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          />
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    if (fType === 'checkbox') {
      return (
        <div key={idStr} className={spanClass}>
          <label className="flex items-center gap-2.5 pt-2 cursor-pointer">
            <input
              type="checkbox"
              name={inputName}
              checked={value === '1' || value === 'true' || value === true}
              onChange={(e) => handleCustomFieldChange(idStr, e.target.checked ? '1' : '')}
              className="rounded border-slate-300 text-navy-900 focus:ring-gold-500"
            />
            <span className="text-xs font-bold text-navy-900">
              {label} {isRequired && <span className="text-rose-600">*</span>}
            </span>
          </label>
          {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
        </div>
      );
    }

    const inputType = ['date', 'email', 'tel', 'number'].includes(fType) ? fType : 'text';

    return (
      <div key={idStr} className={spanClass}>
        <label className="block text-xs font-bold text-navy-900 mb-1.5">
          {label} {isRequired && <span className="text-rose-600">*</span>}
        </label>
        <input
          type={inputType}
          name={inputName}
          required={isRequired}
          value={value}
          onChange={(e) => handleCustomFieldChange(idStr, e.target.value)}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
            err ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
          }`}
        />
        {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
      </div>
    );
  };

  return (
    <div>
      <PageHeader
        badge="Admissions"
        title={meta?.page_title || meta?.title || 'Online Admission'}
        subtitle="Apply online for admission to Horizon Public School or download the offline application form."
        breadcrumbs={[{ label: 'Online Admission' }]}
        actions={
          <div className="flex flex-wrap gap-3">
            {meta?.application_form_url && (
              <a
                href={meta.application_form_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition"
              >
                <Download className="w-4 h-4 text-gold-400" />
                <span>Download PDF Form</span>
              </a>
            )}
            <Link
              to="/admission-status"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Track Application Status</span>
            </Link>
          </div>
        }
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loadingMeta ? (
          <SkeletonGrid count={2} hasImage={false} colsClass="grid-cols-1 lg:grid-cols-2" />
        ) : bundleSynced === false && !meta ? (
          <SyncPendingState
            title="Admission configuration syncing soon"
            message="The local admission form configuration (/cms-sync/bundle.json) has not been synced yet. You can still track an existing application below."
            action={
              <Link
                to="/admission-status"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-navy-800 transition"
              >
                <ClipboardCheck className="w-4 h-4 text-gold-400" />
                <span>Track Admission Status</span>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Instructions, Fee Structure & Terms */}
            <div className="lg:col-span-5 space-y-6">
              {meta?.description && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <h2 className="font-heading text-xl font-bold text-navy-950 mb-3">
                    {meta.title || 'Admission Guidelines'}
                  </h2>
                  <div
                    className="prose prose-sm max-w-none text-slate-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(meta.description) }}
                  />
                </div>
              )}

              {meta?.fee_elements && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <h2 className="font-heading text-xl font-bold text-navy-950 mb-4">
                    Fee Structure
                  </h2>
                  <FeeElementsDisplay feeElements={meta.fee_elements} />
                </div>
              )}

              {(meta?.terms_conditions_title || meta?.terms_conditions_description) && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <h2 className="font-heading text-lg font-bold text-navy-950 mb-2">
                    {meta.terms_conditions_title || 'Terms & Conditions'}
                  </h2>
                  {meta.terms_conditions_description && (
                    <div
                      className="prose prose-sm max-w-none text-slate-600 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeHtml(meta.terms_conditions_description),
                      }}
                    />
                  )}
                </div>
              )}

              <div className="bg-navy-950 text-white rounded-2xl p-6 shadow-royal">
                <h3 className="font-heading text-lg font-bold text-gold-400">
                  Already Applied?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Use your application reference number to check approval status anytime.
                </p>
                <Link
                  to="/admission-status"
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Check Admission Status</span>
                </Link>
              </div>
            </div>

            {/* Right: Dynamic Online Application Form */}
            <div className="lg:col-span-7">
              {submissionResult?.reference_no && (
                <div className="mb-6 bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 sm:p-8 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-heading text-xl font-bold text-emerald-950">
                        Application Submitted Successfully!
                      </h2>
                      <p className="mt-1 text-sm text-emerald-800">
                        Please save your Reference Number to track your admission status.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 font-mono text-lg font-extrabold text-navy-950 tracking-wider">
                          {submissionResult.reference_no}
                        </div>
                        <button
                          type="button"
                          onClick={() => copyReferenceNo(submissionResult.reference_no)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </button>
                        <Link
                          to={`/admission-status?reference_no=${encodeURIComponent(
                            submissionResult.reference_no
                          )}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition"
                        >
                          <ClipboardCheck className="w-3.5 h-3.5 text-gold-400" />
                          <span>Track Status Now</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-premium">
                <div className="flex items-center gap-3 pb-5 mb-6 border-b border-slate-100">
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy-950">
                      Student Admission Form
                    </h2>
                    <p className="text-xs text-slate-500">
                      Fields marked with * are required.
                    </p>
                  </div>
                </div>

                {submitError && (
                  <ErrorState
                    className="mb-6"
                    title="Submission Error"
                    message={submitError.message}
                    fieldErrors={submitError.fieldErrors}
                  />
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {groupedStudentFields.map((group) => (
                    <div key={group.key} className="space-y-4">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-royal-800 border-b border-slate-100 pb-2">
                        {group.title}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {group.fields.map((field) => renderStudentField(field))}
                      </div>
                    </div>
                  ))}

                  {activeCustomFields.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-royal-800 border-b border-slate-100 pb-2">
                        Additional Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activeCustomFields.map((cf) => renderCustomField(cf))}
                      </div>
                    </div>
                  )}

                  {(meta?.terms_conditions_title || meta?.terms_conditions_description) && (
                    <div className="pt-2">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => {
                            setAcceptedTerms(e.target.checked);
                            clearError('terms');
                          }}
                          className="mt-0.5 rounded border-slate-300 text-navy-900 focus:ring-gold-500"
                        />
                        <span className="text-xs text-slate-700 leading-relaxed">
                          I have read and agree to the{' '}
                          <strong className="text-navy-950">
                            {meta.terms_conditions_title || 'Admission Terms & Conditions'}
                          </strong>
                          .
                        </span>
                      </label>
                      {fieldErrors.terms && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{fieldErrors.terms}</span>
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-navy-900 via-navy-850 to-navy-950 hover:from-navy-800 hover:to-navy-900 text-white font-bold py-3.5 px-6 rounded-xl shadow-royal transition disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <GraduationCap className="w-4 h-4 text-gold-400" />
                        <span>Submit Admission Application</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
