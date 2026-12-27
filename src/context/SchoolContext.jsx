import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { ENV } from '../config/env';

const SchoolContext = createContext(null);

export function SchoolProvider({ children }) {
  const [bundleSynced, setBundleSynced] = useState(null);
  const [bundleMeta, setBundleMeta] = useState(null);
  const [contactInfo, setContactInfo] = useState({
    address: ENV.ADDRESS,
    phone: ENV.CONTACT_PHONE,
    email: ENV.CONTACT_EMAIL,
    box_title: null,
    box_description: null,
    box_image_url: null,
    map_iframe: null,
  });
  const [contactLoading, setContactLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadLocalCmsContext = useCallback(async (force = false) => {
    try {
      setContactLoading(true);
      const { synced, bundle } = await api.loadLocalBundle(force);
      setBundleSynced(synced);
      setBundleMeta(synced ? bundle?.meta || {} : null);

      const contact = synced ? bundle?.sections?.contact : null;
      if (contact) {
        setContactInfo((prev) => ({
          ...prev,
          ...contact,
          address: contact.address || ENV.ADDRESS,
          phone: contact.phone || ENV.CONTACT_PHONE,
          email: contact.email || ENV.CONTACT_EMAIL,
        }));
      }
    } finally {
      setContactLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLocalCmsContext(false);
  }, [loadLocalCmsContext]);

  return (
    <SchoolContext.Provider
      value={{
        schoolName: ENV.SCHOOL_NAME,
        schoolLogo: ENV.SCHOOL_LOGO,
        tenantId: ENV.TENANT_ID,
        bundleSynced,
        bundleMeta,
        contactInfo,
        contactLoading,
        refreshContact: () => loadLocalCmsContext(true),
        toast,
        showToast,
        closeToast,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) {
    throw new Error('useSchool must be used within SchoolProvider');
  }
  return ctx;
}
