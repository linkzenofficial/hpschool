import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { ENV } from '../../config/env';
import { useJsonLd } from '../../hooks/useSeo';

export default function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbs = [],
  actions = null,
}) {
  const breadcrumbSchema = useMemo(() => {
    const items = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${ENV.SITE_URL}/`,
      },
      ...breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: crumb.label,
        item: crumb.to
          ? `${ENV.SITE_URL}${crumb.to}`
          : typeof window !== 'undefined' && window.location?.pathname
          ? `${ENV.SITE_URL}${window.location.pathname}`
          : `${ENV.SITE_URL}/`,
      })),
    ];

    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    };
  }, [breadcrumbs]);

  useJsonLd('page-breadcrumbs', breadcrumbSchema);

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white border-b border-gold-500/20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.16),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.2),transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-slate-300 mb-4">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-gold-400 transition">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-gold-400 transition">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold-400 font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl">
            {badge && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-gold-500/15 text-gold-300 border border-gold-500/30 mb-3">
                {badge}
              </span>
            )}
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex-shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
