import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Search,
  GraduationCap,
  Briefcase,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  BadgeCheck,
} from 'lucide-react';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { sanitizeHtml } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { AvatarFallback } from '../components/ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../components/ui/FeedbackStates';

const PAGE_SIZE = 12;

export default function TeachersPage() {
  const { bundleSynced } = useSchool();
  const [staffList, setStaffList] = useState([]);
  const [roles, setRoles] = useState([]);
  const [pageSettings, setPageSettings] = useState(null);
  const [departments, setDepartments] = useState([]);

  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedDept, setSelectedDept] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [activeMember, setActiveMember] = useState(null);

  useSeo({
    title: 'Teachers & Staff Directory',
    pageTitle: pageSettings?.page_title,
    description:
      pageSettings?.meta_description ||
      'Browse teachers, administrative staff, department heads, and specialists at Horizon Public School.',
    keywords: pageSettings?.meta_keyword,
  });

  const loadDirectory = useCallback(async () => {
    try {
      setLoading(true);
      const [teachersData, deptData] = await Promise.all([
        api.getTeachers(),
        api.getTeacherDepartments(),
      ]);
      setPageSettings(teachersData?.page_settings ?? null);
      setRoles(Array.isArray(teachersData?.roles) ? teachersData.roles : []);
      setStaffList(Array.isArray(teachersData?.teachers) ? teachersData.teachers : []);
      setDepartments(Array.isArray(deptData) ? deptData : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDirectory();
  }, [loadDirectory]);

  // Build role filter options from sections.teachers.roles + fallback to member.role_name
  const roleOptions = useMemo(() => {
    const map = new Map();
    roles.forEach((r) => {
      if (r?.name) {
        map.set(String(r.id ?? r.name), {
          key: String(r.id ?? r.name),
          id: r.id,
          name: r.name,
          prefix: r.prefix,
        });
      }
    });
    staffList.forEach((member) => {
      if (member?.role_name) {
        const key = String(member.role_id ?? member.role_name);
        if (!map.has(key)) {
          map.set(key, {
            key,
            id: member.role_id,
            name: member.role_name,
            prefix: member.role_prefix,
          });
        }
      }
    });
    return Array.from(map.values());
  }, [roles, staffList]);

  // Build department filter options from sections.teacher_departments (department_id/department_name)
  const departmentOptions = useMemo(() => {
    const names = new Set();
    departments.forEach((d) => {
      const name = d?.department_name || d?.name;
      if (name) names.add(String(name));
    });
    staffList.forEach((m) => {
      if (m?.department_name) names.add(String(m.department_name));
    });
    return ['All', ...Array.from(names)];
  }, [departments, staffList]);

  const filteredStaff = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return staffList.filter((member) => {
      const matchesRole =
        selectedRole === 'All' ||
        String(member.role_id ?? '') === selectedRole ||
        (member.role_name && member.role_name.toLowerCase() === selectedRole.toLowerCase()) ||
        (member.role_prefix && member.role_prefix.toLowerCase() === selectedRole.toLowerCase());

      const matchesDept =
        selectedDept === 'All' ||
        (member.department_name &&
          member.department_name.toLowerCase() === selectedDept.toLowerCase());

      const matchesSearch =
        !q ||
        (member.name && member.name.toLowerCase().includes(q)) ||
        (member.role_name && member.role_name.toLowerCase().includes(q)) ||
        (member.designation_name && member.designation_name.toLowerCase().includes(q)) ||
        (member.department_name && member.department_name.toLowerCase().includes(q)) ||
        (member.qualification && member.qualification.toLowerCase().includes(q));

      return matchesRole && matchesDept && matchesSearch;
    });
  }, [staffList, selectedRole, selectedDept, searchQuery]);

  useEffect(() => {
    setPage(1);
  }, [selectedRole, selectedDept, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredStaff.length / PAGE_SIZE));
  const paginatedStaff = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredStaff.slice(start, start + PAGE_SIZE);
  }, [filteredStaff, page]);

  const handleOpenMember = async (member) => {
    const localDetail = member?.id ? await api.getTeacherById(member.id) : null;
    setActiveMember(localDetail || member);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedRole('All');
    setSelectedDept('All');
  };

  return (
    <div>
      <PageHeader
        badge="Faculty & Staff"
        title={pageSettings?.page_title || 'Teachers & Staff Directory'}
        subtitle="Meet our teaching faculty, administrative leaders, librarians, accountants, and support staff."
        breadcrumbs={[
          { label: 'Academics', to: '/academics' },
          { label: 'Teachers & Staff' },
        ]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search, Role Filter & Department Filter */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="relative md:col-span-6">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, designation, department, or qualification..."
                aria-label="Search teachers and staff"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                aria-label="Filter by department"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'All' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex gap-2">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                aria-label="Filter by staff role"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                <option value="All">All Staff Roles</option>
                {roleOptions.map((role) => (
                  <option key={role.key} value={role.key}>
                    {role.name}
                  </option>
                ))}
              </select>

              {(searchQuery || selectedDept !== 'All' || selectedRole !== 'All') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  title="Reset filters"
                  className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Role Filter Pills */}
          {roleOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
                Role:
              </span>
              <button
                type="button"
                onClick={() => setSelectedRole('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  selectedRole === 'All'
                    ? 'bg-navy-900 text-gold-400 shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All ({staffList.length})
              </button>
              {roleOptions.map((role) => {
                const active = selectedRole === role.key;
                return (
                  <button
                    key={role.key}
                    type="button"
                    onClick={() => setSelectedRole(role.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                      active
                        ? 'bg-navy-900 text-gold-400 shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {role.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Directory Grid */}
        {loading ? (
          <SkeletonGrid count={6} hasImage={false} />
        ) : bundleSynced === false && staffList.length === 0 ? (
          <SyncPendingState />
        ) : filteredStaff.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No staff members matched your criteria"
            message="Try adjusting the role filter, department filter, or search query."
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedStaff.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-premium hover:border-gold-400/70 transition flex flex-col"
                >
                  <div className="flex items-start gap-4">
                    <AvatarFallback
                      src={member.photo_url}
                      name={member.name}
                      roundedClass="rounded-2xl"
                      className="w-20 h-20 border border-gold-400/50"
                      textClassName="text-xl"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-sans text-lg font-bold text-navy-950 truncate">
                        {member.name}
                      </h2>

                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {member.role_name && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy-900 text-gold-300 text-[11px] font-bold">
                            <BadgeCheck className="w-3 h-3" />
                            <span>{member.role_name}</span>
                          </span>
                        )}
                        {member.designation_name && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal-50 text-royal-800 border border-royal-200 text-[11px] font-bold">
                            {member.designation_name}
                          </span>
                        )}
                      </div>

                      {member.department_name && (
                        <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-gold-50 text-gold-800 border border-gold-200 text-[11px] font-semibold">
                          {member.department_name}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 flex-1">
                    {member.qualification && (
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-gold-600 flex-shrink-0" />
                        <span className="truncate">{member.qualification}</span>
                      </div>
                    )}
                    {member.total_experience && (
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-royal-600 flex-shrink-0" />
                        <span>{member.total_experience}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenMember(member)}
                      className="text-xs font-bold text-navy-900 hover:text-royal-700 transition"
                    >
                      View Full Profile →
                    </button>

                    <div className="flex items-center gap-2">
                      {member.facebook_url && (
                        <a
                          href={member.facebook_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} Facebook`}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 flex items-center justify-center transition"
                        >
                          <FaFacebookF className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.twitter_url && (
                        <a
                          href={member.twitter_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} Twitter`}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-600 flex items-center justify-center transition"
                        >
                          <FaTwitter className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.linkedin_url && (
                        <a
                          href={member.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 flex items-center justify-center transition"
                        >
                          <FaLinkedinIn className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-navy-900 disabled:opacity-40 hover:bg-slate-50 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs font-semibold text-slate-500">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-navy-900 disabled:opacity-40 hover:bg-slate-50 transition"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Staff Profile Modal */}
      {activeMember && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="staff-modal-name"
          onClick={() => setActiveMember(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <AvatarFallback
                  src={activeMember.photo_url}
                  name={activeMember.name}
                  roundedClass="rounded-2xl"
                  className="w-20 h-20 border-2 border-gold-400"
                  textClassName="text-2xl"
                />
                <div>
                  <h2
                    id="staff-modal-name"
                    className="font-heading text-xl sm:text-2xl font-bold text-navy-950"
                  >
                    {activeMember.name}
                  </h2>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeMember.role_name && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy-900 text-gold-300 text-[11px] font-bold">
                        <BadgeCheck className="w-3 h-3" />
                        <span>{activeMember.role_name}</span>
                      </span>
                    )}
                    {activeMember.designation_name && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal-50 text-royal-800 border border-royal-200 text-[11px] font-bold">
                        {activeMember.designation_name}
                      </span>
                    )}
                    {activeMember.department_name && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-50 text-gold-800 border border-gold-200 text-[11px] font-semibold">
                        {activeMember.department_name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveMember(null)}
                aria-label="Close staff profile"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-3 text-sm text-slate-700">
              {activeMember.qualification && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Qualification
                  </span>
                  <span className="font-semibold text-navy-950">
                    {activeMember.qualification}
                  </span>
                </div>
              )}
              {activeMember.total_experience && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Total Experience
                  </span>
                  <span className="font-semibold text-navy-950">
                    {activeMember.total_experience}
                  </span>
                </div>
              )}
              {activeMember.experience_details && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Experience Details
                  </span>
                  <div
                    className="prose prose-sm max-w-none text-slate-700"
                    dangerouslySetInnerHTML={{
                      __html: sanitizeHtml(activeMember.experience_details),
                    }}
                  />
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {activeMember.facebook_url && (
                  <a
                    href={activeMember.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 flex items-center justify-center transition"
                  >
                    <FaFacebookF className="w-4 h-4" />
                  </a>
                )}
                {activeMember.twitter_url && (
                  <a
                    href={activeMember.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-600 flex items-center justify-center transition"
                  >
                    <FaTwitter className="w-4 h-4" />
                  </a>
                )}
                {activeMember.linkedin_url && (
                  <a
                    href={activeMember.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 flex items-center justify-center transition"
                  >
                    <FaLinkedinIn className="w-4 h-4" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveMember(null)}
                className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-navy-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
