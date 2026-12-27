export const ENV = {
  SITE_URL: (import.meta.env.VITE_SITE_URL || 'https://hpschool.in').replace(/\/+$/, ''),
  CMS_LOCAL_BASE_PATH: (
    import.meta.env.VITE_CMS_LOCAL_BASE_PATH || '/cms-sync'
  ).replace(/\/+$/, ''),
  API_BASE_URL: (
    import.meta.env.VITE_API_BASE_URL || 'https://api.nextvalley.in/api/frontend'
  ).replace(/\/+$/, ''),
  TENANT_ID: Number(import.meta.env.VITE_TENANT_ID || 27),
  SCHOOL_NAME: import.meta.env.VITE_SCHOOL_NAME || 'Horizon Public School',
  URL_ALIAS: import.meta.env.VITE_URL_ALIAS || '/horizon-public-school',
  CONTACT_EMAIL: import.meta.env.VITE_CONTACT_EMAIL || 'horizonpublicschool@gmail.com',
  CONTACT_PHONE: import.meta.env.VITE_CONTACT_PHONE || '9957017238',
  ADDRESS: import.meta.env.VITE_ADDRESS || 'Gariya',
  SCHOOL_LOGO:
    import.meta.env.VITE_SCHOOL_LOGO ||
    'https://api.nextvalley.in/uploads/app_image/logo-27.png?v=1797354889',
  ADMIN_LOGIN_URL: import.meta.env.VITE_ADMIN_LOGIN_URL || 'https://admin.hpschool.in/',
};
