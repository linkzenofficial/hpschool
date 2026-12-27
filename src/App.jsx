import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SchoolProvider } from './context/SchoolContext';
import { ENV } from './config/env';
import SiteLayout from './components/layout/SiteLayout';

import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import AcademicsPage from './pages/AcademicsPage';
import LeadershipPage from './pages/LeadershipPage';
import TeachersPage from './pages/TeachersPage';
import GalleryPage from './pages/GalleryPage';
import AdmissionPage from './pages/AdmissionPage';
import AdmissionStatusPage from './pages/AdmissionStatusPage';
import StudentPortalPage from './pages/StudentPortalPage';
import AdmitCardPage from './pages/AdmitCardPage';
import MarksheetPage from './pages/MarksheetPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const alias = ENV.URL_ALIAS.startsWith('/') ? ENV.URL_ALIAS : `/${ENV.URL_ALIAS}`;

  return (
    <SchoolProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path={alias} element={<Navigate to="/" replace />} />
            <Route path={`${alias}/*`} element={<Navigate to="/" replace />} />

            <Route path="/news" element={<NewsPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/teachers" element={<TeachersPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/admission" element={<AdmissionPage />} />
            <Route path="/admission-status" element={<AdmissionStatusPage />} />
            <Route path="/student-portal" element={<StudentPortalPage />} />
            <Route path="/admit-card" element={<AdmitCardPage />} />
            <Route path="/marksheet" element={<MarksheetPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SchoolProvider>
  );
}
