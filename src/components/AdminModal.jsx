import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  KeyRound, 
  LogOut, 
  LayoutDashboard, 
  GraduationCap, 
  Bell, 
  Calendar, 
  Camera, 
  Users, 
  Settings, 
  MessageSquare,
  Plus,
  Trash2,
  Edit3,
  Search,
  Printer,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSchool } from '../context/SchoolContext';
import { api } from '../services/api';

export default function AdminModal({ isOpen, onClose }) {
  const { admin, login, logout, isAuthenticated } = useAuth();
  const { 
    schoolInfo, 
    setSchoolInfo, 
    notices, 
    events, 
    gallery, 
    teachers, 
    showToast, 
    refreshData 
  } = useSchool();

  // Login form state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState('overview');
  const [admissions, setAdmissions] = useState([]);
  const [admissionFilter, setAdmissionFilter] = useState('All');
  const [admissionSearch, setAdmissionSearch] = useState('');
  const [admissionStats, setAdmissionStats] = useState({ total: 0, newCount: 0, underReview: 0, admitted: 0 });
  const [contacts, setContacts] = useState([]);

  // Sub-modals inside admin
  const [isNoticeFormOpen, setIsNoticeFormOpen] = useState(false);
  const [noticeFormData, setNoticeFormData] = useState({ title: '', category: 'Admissions', date: new Date().toISOString().split('T')[0], description: '', isPinned: false });
  const [editingNoticeId, setEditingNoticeId] = useState(null);

  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [eventFormData, setEventFormData] = useState({ title: '', date: '', time: '10:00 AM', venue: 'Campus Auditorium', description: '', category: 'Celebration' });

  const [isGalleryFormOpen, setIsGalleryFormOpen] = useState(false);
  const [galleryFormData, setGalleryFormData] = useState({ title: '', category: 'Campus', image: '', caption: '' });

  const [isTeacherFormOpen, setIsTeacherFormOpen] = useState(false);
  const [teacherFormData, setTeacherFormData] = useState({ name: '', role: '', qualification: '', experience: '', subject: '', image: '' });

  const [settingsFormData, setSettingsFormData] = useState({ ...schoolInfo });

  // Load dashboard data when opened and authenticated
  React.useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadData();
    }
  }, [isOpen, isAuthenticated]);

  React.useEffect(() => {
    setSettingsFormData({ ...schoolInfo });
  }, [schoolInfo]);

  const loadData = async () => {
    try {
      const [admRes, statsRes, cntRes] = await Promise.all([
        api.getAdmissions(),
        api.getAdmissionStats(),
        api.getContacts()
      ]);
      if (admRes.data) setAdmissions(admRes.data);
      if (statsRes.data) setAdmissionStats(statsRes.data);
      if (cntRes.data) setContacts(cntRes.data);
    } catch (e) {
      console.warn(e);
    }
  };

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    try {
      const res = await login(username, password);
      if (res.success) {
        showToast('Welcome to Horizon Admin Portal!', 'success');
        loadData();
      } else {
        setLoginError(res.message || 'Invalid credentials.');
      }
    } catch (err) {
      setLoginError('Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  // Status Updater for Admissions
  const handleUpdateAdmissionStatus = async (id, status) => {
    const res = await api.updateAdmission(id, { status });
    if (res.success) {
      setAdmissions(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      showToast(`Status updated to ${status}.`, 'success');
      api.getAdmissionStats().then(s => s.data && setAdmissionStats(s.data));
    }
  };

  const handleDeleteAdmission = async (id) => {
    if (window.confirm(`Delete enquiry ${id}?`)) {
      await api.deleteAdmission(id);
      setAdmissions(prev => prev.filter(a => a.id !== id));
      showToast('Enquiry deleted.', 'info');
      api.getAdmissionStats().then(s => s.data && setAdmissionStats(s.data));
    }
  };

  // Notice Handlers
  const handleSaveNotice = async (e) => {
    e.preventDefault();
    if (!noticeFormData.title) return;

    if (editingNoticeId) {
      await api.updateNotice(editingNoticeId, noticeFormData);
      showToast('Notice updated!', 'success');
    } else {
      await api.createNotice(noticeFormData);
      showToast('New notice published!', 'success');
    }
    setIsNoticeFormOpen(false);
    setEditingNoticeId(null);
    setNoticeFormData({ title: '', category: 'Admissions', date: new Date().toISOString().split('T')[0], description: '', isPinned: false });
    refreshData();
  };

  const handleDeleteNotice = async (id) => {
    if (window.confirm('Delete this notice?')) {
      await api.deleteNotice(id);
      showToast('Notice removed.', 'info');
      refreshData();
    }
  };

  // Event Handlers
  const handleSaveEvent = async (e) => {
    e.preventDefault();
    if (!eventFormData.title || !eventFormData.date) return;
    await api.createEvent(eventFormData);
    showToast('Event added!', 'success');
    setIsEventFormOpen(false);
    setEventFormData({ title: '', date: '', time: '10:00 AM', venue: 'Campus Auditorium', description: '', category: 'Celebration' });
    refreshData();
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm('Delete this event?')) {
      await api.deleteEvent(id);
      showToast('Event removed.', 'info');
      refreshData();
    }
  };

  // Gallery Handlers
  const handleSaveGallery = async (e) => {
    e.preventDefault();
    if (!galleryFormData.title || !galleryFormData.image) return;
    await api.addGalleryItem(galleryFormData);
    showToast('Photo added to gallery!', 'success');
    setIsGalleryFormOpen(false);
    setGalleryFormData({ title: '', category: 'Campus', image: '', caption: '' });
    refreshData();
  };

  const handleDeleteGallery = async (id) => {
    if (window.confirm('Delete this photo?')) {
      await api.deleteGalleryItem(id);
      showToast('Photo removed.', 'info');
      refreshData();
    }
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGalleryFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Teacher Handlers
  const handleSaveTeacher = async (e) => {
    e.preventDefault();
    if (!teacherFormData.name || !teacherFormData.role) return;
    await api.createTeacher(teacherFormData);
    showToast('Faculty member added!', 'success');
    setIsTeacherFormOpen(false);
    setTeacherFormData({ name: '', role: '', qualification: '', experience: '', subject: '', image: '' });
    refreshData();
  };

  const handleDeleteTeacher = async (id) => {
    if (window.confirm('Remove this teacher?')) {
      await api.deleteTeacher(id);
      showToast('Faculty member removed.', 'info');
      refreshData();
    }
  };

  // Contact Handlers
  const handleMarkReplied = async (id) => {
    await api.updateContact(id, { status: 'Replied' });
    setContacts(prev => prev.map(c => c.id === id ? { ...c, status: 'Replied' } : c));
    showToast('Inquiry marked as replied.', 'success');
  };

  const handleDeleteContact = async (id) => {
    if (window.confirm('Delete message?')) {
      await api.deleteContact(id);
      setContacts(prev => prev.filter(c => c.id !== id));
      showToast('Message deleted.', 'info');
    }
  };

  // Settings Save
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    const res = await api.updateSettings(settingsFormData);
    if (res.success) {
      setSchoolInfo(res.data);
      showToast('School settings updated!', 'success');
    }
  };

  const handleResetDefaults = async () => {
    if (window.confirm('Reset all demo data to factory defaults?')) {
      await api.resetToDefaults();
      refreshData();
      loadData();
      showToast('Demo data reset.', 'info');
    }
  };

  const filteredAdmissions = admissions.filter(a => {
    const matchStatus = admissionFilter === 'All' || a.status.toLowerCase() === admissionFilter.toLowerCase();
    const matchSearch = a.studentName.toLowerCase().includes(admissionSearch.toLowerCase()) ||
                        a.parentName.toLowerCase().includes(admissionSearch.toLowerCase()) ||
                        a.phone.includes(admissionSearch) ||
                        a.id.toLowerCase().includes(admissionSearch.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="bg-slate-100 rounded-3xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-300 overflow-hidden relative animate-scale-up">
        
        {/* Modal Top Header */}
        <div className="bg-navy-950 text-white px-6 py-4 flex items-center justify-between border-b border-gold-500/30 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <img src="/logo.svg" alt="Logo" className="w-8 h-8 object-contain" />
            <div>
              <span className="font-heading font-bold text-sm sm:text-base text-white">
                Horizon Public School <span className="text-gold-400">Admin Portal</span>
              </span>
              <span className="text-[10px] text-slate-400 block">
                Direct In-Browser Content Management
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {isAuthenticated && (
              <button
                onClick={() => {
                  logout();
                  showToast('Signed out of admin.', 'info');
                }}
                className="text-xs bg-rose-600/90 hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {!isAuthenticated ? (
            /* Sign In Screen */
            <div className="max-w-md mx-auto py-10">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-amber-50 text-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Lock className="w-6 h-6 text-gold-600" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy-950">
                    Administrator Login
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Sign in to manage admissions, circulars, gallery, and staff
                  </p>
                </div>

                {loginError && (
                  <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">Username / Email</label>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-royal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">Password</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-royal-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-navy-950 hover:bg-navy-900 text-gold-400 font-extrabold py-2.5 rounded-xl text-xs sm:text-sm transition shadow-md"
                  >
                    {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
                  </button>
                </form>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase text-slate-500 block mb-2 text-center">
                    One-Click Demo Credentials
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => { setUsername('admin'); setPassword('admin123'); }}
                      className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border text-slate-700 text-left"
                    >
                      <span className="font-bold text-navy-950 block">Superadmin</span>
                      <span>admin / admin123</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setUsername('admin@horizonps.edu'); setPassword('Admin@2026'); }}
                      className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border text-slate-700 text-left"
                    >
                      <span className="font-bold text-navy-950 block">Principal Office</span>
                      <span>Admin@2026</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Logged-In Admin Dashboard Tabs */
            <div className="space-y-6">
              
              {/* Tab Navigation */}
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-300">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'overview' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Overview</span>
                </button>

                <button
                  onClick={() => setActiveTab('admissions')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'admissions' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Admissions ({admissions.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('notices')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'notices' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Notices ({notices.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('events')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'events' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Events ({events.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'gallery' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Gallery ({gallery.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('teachers')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'teachers' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Faculty ({teachers.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('contacts')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'contacts' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Messages ({contacts.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    activeTab === 'settings' ? 'bg-navy-950 text-gold-400 shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>School Info</span>
                </button>

                <button
                  onClick={handleResetDefaults}
                  className="ml-auto text-xs text-amber-700 hover:text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 flex items-center space-x-1"
                  title="Reset Demo Data"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Demo</span>
                </button>
              </div>

              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500 font-bold uppercase">Total Enquiries</span>
                      <span className="text-2xl font-extrabold text-navy-950 block mt-1">{admissions.length}</span>
                      <span className="text-[10px] text-amber-600 font-bold">{admissionStats.newCount} New</span>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500 font-bold uppercase">Active Notices</span>
                      <span className="text-2xl font-extrabold text-navy-950 block mt-1">{notices.length}</span>
                      <span className="text-[10px] text-royal-600 font-bold">Published</span>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500 font-bold uppercase">School Events</span>
                      <span className="text-2xl font-extrabold text-navy-950 block mt-1">{events.length}</span>
                      <span className="text-[10px] text-emerald-600 font-bold">Calendar</span>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500 font-bold uppercase">Gallery Photos</span>
                      <span className="text-2xl font-extrabold text-navy-950 block mt-1">{gallery.length}</span>
                      <span className="text-[10px] text-indigo-600 font-bold">{teachers.length} Faculty</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border shadow-sm flex flex-wrap gap-2.5">
                    <button
                      onClick={() => { setNoticeFormData({ title: '', category: 'Admissions', date: new Date().toISOString().split('T')[0], description: '', isPinned: true }); setEditingNoticeId(null); setIsNoticeFormOpen(true); }}
                      className="bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Notice</span>
                    </button>
                    <button
                      onClick={() => setIsEventFormOpen(true)}
                      className="bg-royal-700 hover:bg-royal-800 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Event</span>
                    </button>
                    <button
                      onClick={() => setIsGalleryFormOpen(true)}
                      className="bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                    </button>
                    <button
                      onClick={() => setIsTeacherFormOpen(true)}
                      className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Faculty</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ADMISSIONS TAB */}
              {activeTab === 'admissions' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center space-x-2">
                      {['All', 'New', 'Under Review', 'Admitted', 'Rejected'].map(s => (
                        <button
                          key={s}
                          onClick={() => setAdmissionFilter(s)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                            admissionFilter === s ? 'bg-navy-950 text-gold-400' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full sm:w-56">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search student or phone..."
                        value={admissionSearch}
                        onChange={(e) => setAdmissionSearch(e.target.value)}
                        className="w-full bg-slate-50 border rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 font-bold text-slate-700">
                          <th className="p-2.5">Ref ID</th>
                          <th className="p-2.5">Student &amp; Parent</th>
                          <th className="p-2.5">Class &amp; Type</th>
                          <th className="p-2.5">Phone</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredAdmissions.map(adm => (
                          <tr key={adm.id} className="hover:bg-slate-50">
                            <td className="p-2.5 font-mono font-bold text-navy-950">{adm.id}</td>
                            <td className="p-2.5">
                              <span className="font-bold block">{adm.studentName}</span>
                              <span className="text-slate-500 text-[11px]">{adm.parentName}</span>
                            </td>
                            <td className="p-2.5">
                              <span className="font-bold text-royal-700 block">{adm.classApplying}</span>
                              <span className="text-[10px] text-slate-500">{adm.type}</span>
                            </td>
                            <td className="p-2.5 font-mono">{adm.phone}</td>
                            <td className="p-2.5">
                              <select
                                value={adm.status}
                                onChange={(e) => handleUpdateAdmissionStatus(adm.id, e.target.value)}
                                className="text-[11px] font-bold p-1 rounded border"
                              >
                                <option value="New">New</option>
                                <option value="Under Review">Under Review</option>
                                <option value="Admitted">Admitted</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="p-2.5 text-right">
                              <button onClick={() => handleDeleteAdmission(adm.id)} className="text-slate-400 hover:text-rose-600">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* NOTICES TAB */}
              {activeTab === 'notices' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-heading font-bold text-base text-navy-950">Notice Board</h4>
                    <button
                      onClick={() => { setNoticeFormData({ title: '', category: 'Admissions', date: new Date().toISOString().split('T')[0], description: '', isPinned: false }); setEditingNoticeId(null); setIsNoticeFormOpen(true); }}
                      className="bg-navy-950 text-gold-400 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Notice</span>
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {notices.map(n => (
                      <div key={n.id} className="py-3 flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2 text-[11px]">
                            {n.isPinned && <span className="bg-amber-100 text-amber-900 font-bold px-1.5 py-0.2 rounded">PINNED</span>}
                            <span className="text-royal-700 font-bold">{n.category}</span>
                            <span className="text-slate-400">{n.date}</span>
                          </div>
                          <h5 className="font-bold text-xs sm:text-sm text-navy-950 mt-0.5">{n.title}</h5>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => { setEditingNoticeId(n.id); setNoticeFormData(n); setIsNoticeFormOpen(true); }}
                            className="p-1.5 text-slate-500 hover:text-royal-700"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteNotice(n.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* EVENTS TAB */}
              {activeTab === 'events' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-heading font-bold text-base text-navy-950">School Calendar Events</h4>
                    <button
                      onClick={() => setIsEventFormOpen(true)}
                      className="bg-navy-950 text-gold-400 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Event</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {events.map(e => (
                      <div key={e.id} className="bg-slate-50 p-3.5 rounded-xl border flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold text-royal-700 bg-royal-100 px-1.5 py-0.5 rounded">{e.category}</span>
                          <h5 className="font-bold text-xs sm:text-sm text-navy-950 mt-1">{e.title}</h5>
                          <p className="text-[11px] text-slate-500 mt-1">📅 {e.date} • ⏰ {e.time}</p>
                          <p className="text-[11px] text-slate-500">📍 {e.venue}</p>
                        </div>
                        <button onClick={() => handleDeleteEvent(e.id)} className="text-slate-400 hover:text-rose-600 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* GALLERY TAB */}
              {activeTab === 'gallery' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-heading font-bold text-base text-navy-950">Campus Photo Gallery</h4>
                    <button
                      onClick={() => setIsGalleryFormOpen(true)}
                      className="bg-navy-950 text-gold-400 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {gallery.map(img => (
                      <div key={img.id} className="relative rounded-xl overflow-hidden h-32 bg-navy-950 group">
                        <img src={img.image} alt={img.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-navy-950/70 p-2 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition">
                          <span className="text-[10px] text-gold-400 font-bold">{img.category}</span>
                          <div className="flex justify-between items-end">
                            <span className="text-[10px] text-white truncate max-w-[100px]">{img.title}</span>
                            <button onClick={() => handleDeleteGallery(img.id)} className="text-rose-400 hover:text-rose-300">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TEACHERS TAB */}
              {activeTab === 'teachers' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-heading font-bold text-base text-navy-950">Faculty Directory</h4>
                    <button
                      onClick={() => setIsTeacherFormOpen(true)}
                      className="bg-navy-950 text-gold-400 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Faculty</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {teachers.map(t => (
                      <div key={t.id} className="p-3 bg-slate-50 rounded-xl border flex items-center space-x-3">
                        <img src={t.image} alt={t.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-xs truncate">{t.name}</h5>
                          <p className="text-[10px] text-royal-700 font-semibold">{t.role}</p>
                          <span className="text-[10px] text-slate-500 block">{t.subject}</span>
                        </div>
                        <button onClick={() => handleDeleteTeacher(t.id)} className="text-slate-400 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CONTACTS TAB */}
              {activeTab === 'contacts' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-3">
                  <h4 className="font-heading font-bold text-base text-navy-950">Inquiries Received</h4>
                  <div className="divide-y divide-slate-100">
                    {contacts.map(c => (
                      <div key={c.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold">{c.name}</span>
                            <span className="text-slate-400">• {c.email}</span>
                            <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                              c.status === 'Replied' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>{c.status}</span>
                          </div>
                          <p className="font-semibold text-slate-800 mt-0.5">{c.subject}: <span className="font-normal text-slate-600">{c.message}</span></p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {c.status !== 'Replied' && (
                            <button onClick={() => handleMarkReplied(c.id)} className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border px-2 py-1 rounded">
                              Replied
                            </button>
                          )}
                          <button onClick={() => handleDeleteContact(c.id)} className="text-slate-400 hover:text-rose-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && (
                <div className="bg-white p-5 rounded-2xl border shadow-sm">
                  <h4 className="font-heading font-bold text-base text-navy-950 mb-3">School Information</h4>
                  <form onSubmit={handleSaveSettings} className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold block mb-1">Helpline Phone</label>
                        <input
                          type="text"
                          value={settingsFormData.contact}
                          onChange={(e) => setSettingsFormData({ ...settingsFormData, contact: e.target.value })}
                          className="w-full bg-slate-50 border p-2 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">Official Email</label>
                        <input
                          type="text"
                          value={settingsFormData.email}
                          onChange={(e) => setSettingsFormData({ ...settingsFormData, email: e.target.value })}
                          className="w-full bg-slate-50 border p-2 rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-bold block mb-1">School Address</label>
                      <input
                        type="text"
                        value={settingsFormData.address}
                        onChange={(e) => setSettingsFormData({ ...settingsFormData, address: e.target.value })}
                        className="w-full bg-slate-50 border p-2 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="font-bold block mb-1">Announcement Ticker Text</label>
                      <input
                        type="text"
                        value={settingsFormData.tickerNotice}
                        onChange={(e) => setSettingsFormData({ ...settingsFormData, tickerNotice: e.target.value })}
                        className="w-full bg-slate-50 border p-2 rounded-lg"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-navy-950 text-gold-400 font-bold px-4 py-2 rounded-xl"
                    >
                      Save Settings
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}
        </div>

        {/* MODAL: NOTICE FORM */}
        {isNoticeFormOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-md w-full shadow-2xl">
              <h5 className="font-bold text-sm mb-3">{editingNoticeId ? 'Edit Notice' : 'Publish Notice'}</h5>
              <form onSubmit={handleSaveNotice} className="space-y-3 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Notice Title"
                  value={noticeFormData.title}
                  onChange={(e) => setNoticeFormData({ ...noticeFormData, title: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={noticeFormData.category}
                    onChange={(e) => setNoticeFormData({ ...noticeFormData, category: e.target.value })}
                    className="border p-2 rounded-lg"
                  >
                    <option value="Admissions">Admissions</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Academic">Academic</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Circular">Circular</option>
                  </select>
                  <input
                    type="date"
                    value={noticeFormData.date}
                    onChange={(e) => setNoticeFormData({ ...noticeFormData, date: e.target.value })}
                    className="border p-2 rounded-lg"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Details..."
                  value={noticeFormData.description}
                  onChange={(e) => setNoticeFormData({ ...noticeFormData, description: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                ></textarea>
                <div className="flex justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setIsNoticeFormOpen(false)} className="px-3 py-1 text-slate-500">Cancel</button>
                  <button type="submit" className="bg-navy-950 text-gold-400 px-4 py-1.5 rounded-lg font-bold">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: EVENT FORM */}
        {isEventFormOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-md w-full shadow-2xl">
              <h5 className="font-bold text-sm mb-3">Add Event</h5>
              <form onSubmit={handleSaveEvent} className="space-y-3 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Event Title"
                  value={eventFormData.title}
                  onChange={(e) => setEventFormData({ ...eventFormData, title: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <input
                  type="date"
                  required
                  value={eventFormData.date}
                  onChange={(e) => setEventFormData({ ...eventFormData, date: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Venue"
                  value={eventFormData.venue}
                  onChange={(e) => setEventFormData({ ...eventFormData, venue: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <div className="flex justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setIsEventFormOpen(false)} className="px-3 py-1 text-slate-500">Cancel</button>
                  <button type="submit" className="bg-navy-950 text-gold-400 px-4 py-1.5 rounded-lg font-bold">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: GALLERY FORM */}
        {isGalleryFormOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-md w-full shadow-2xl">
              <h5 className="font-bold text-sm mb-3">Add Photo</h5>
              <form onSubmit={handleSaveGallery} className="space-y-3 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Title"
                  value={galleryFormData.title}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, title: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <select
                  value={galleryFormData.category}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, category: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                >
                  <option value="Campus">Campus</option>
                  <option value="Classrooms">Classrooms</option>
                  <option value="Laboratories">Laboratories</option>
                  <option value="Library">Library</option>
                  <option value="Residential">Residential</option>
                  <option value="Sports">Sports</option>
                  <option value="Activities">Activities</option>
                </select>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileUpload}
                  className="w-full border p-1 rounded-lg"
                />
                <input
                  type="url"
                  placeholder="Or paste image URL"
                  value={galleryFormData.image}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, image: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <div className="flex justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setIsGalleryFormOpen(false)} className="px-3 py-1 text-slate-500">Cancel</button>
                  <button type="submit" className="bg-navy-950 text-gold-400 px-4 py-1.5 rounded-lg font-bold">Add</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: TEACHER FORM */}
        {isTeacherFormOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-md w-full shadow-2xl">
              <h5 className="font-bold text-sm mb-3">Add Teacher</h5>
              <form onSubmit={handleSaveTeacher} className="space-y-3 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Teacher Name"
                  value={teacherFormData.name}
                  onChange={(e) => setTeacherFormData({ ...teacherFormData, name: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <input
                  type="text"
                  required
                  placeholder="Role / Designation"
                  value={teacherFormData.role}
                  onChange={(e) => setTeacherFormData({ ...teacherFormData, role: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={teacherFormData.subject}
                  onChange={(e) => setTeacherFormData({ ...teacherFormData, subject: e.target.value })}
                  className="w-full border p-2 rounded-lg"
                />
                <div className="flex justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setIsTeacherFormOpen(false)} className="px-3 py-1 text-slate-500">Cancel</button>
                  <button type="submit" className="bg-navy-950 text-gold-400 px-4 py-1.5 rounded-lg font-bold">Add</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

