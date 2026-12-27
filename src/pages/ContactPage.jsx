import React, { useState, useEffect, useCallback } from 'react';
import { Phone, Mail, MapPin, Building2 } from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { ENV } from '../config/env';
import { extractMapEmbedUrl, sanitizeHtml } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { MediaImage } from '../components/ui/AvatarOrImage';
import { SkeletonGrid } from '../components/ui/FeedbackStates';

export default function ContactPage() {
  const { bundleSynced } = useSchool();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useSeo({
    title: 'Contact & Location',
    pageTitle: contact?.page_title,
    description:
      contact?.meta_description ||
      `Contact ${ENV.SCHOOL_NAME}, ${ENV.ADDRESS}. Phone: ${ENV.CONTACT_PHONE}, Email: ${ENV.CONTACT_EMAIL}.`,
    keywords: contact?.meta_keyword,
  });

  const loadContact = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getContact();
      setContact(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContact();
  }, [loadContact]);

  const address = contact?.address || ENV.ADDRESS;
  const phone = contact?.phone || ENV.CONTACT_PHONE;
  const email = contact?.email || ENV.CONTACT_EMAIL;
  const mapUrl = extractMapEmbedUrl(contact?.map_iframe);

  return (
    <div>
      <PageHeader
        badge="Get in Touch"
        title={contact?.page_title || 'Contact & Location'}
        subtitle={`Reach out to ${ENV.SCHOOL_NAME} for admissions, academic enquiries, and campus visits.`}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <SkeletonGrid count={2} colsClass="grid-cols-1 lg:grid-cols-2" />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info & Box Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-premium">
                <MediaImage
                  src={contact?.box_image_url}
                  alt={contact?.box_title || ENV.SCHOOL_NAME}
                  className="h-52 w-full"
                  fallbackIcon={Building2}
                  fallbackLabel={contact?.box_title || ENV.SCHOOL_NAME}
                />

                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy-950">
                      {contact?.box_title || ENV.SCHOOL_NAME}
                    </h2>
                    {contact?.box_description ? (
                      <div
                        className="mt-2 prose prose-sm max-w-none text-slate-600 leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: sanitizeHtml(contact.box_description),
                        }}
                      />
                    ) : (
                      bundleSynced === false && (
                        <p className="mt-2 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 inline-block">
                          Content syncing soon — showing default school contact details.
                        </p>
                      )
                    )}
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-700 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                          Campus Address
                        </span>
                        <span className="font-semibold text-navy-950">{address}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-royal-50 text-royal-700 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                          Phone Number
                        </span>
                        <a
                          href={`tel:${phone}`}
                          className="font-bold text-navy-950 hover:text-royal-700 transition"
                        >
                          {phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                          Email Address
                        </span>
                        <a
                          href={`mailto:${email}`}
                          className="font-semibold text-navy-950 hover:text-royal-700 transition break-all"
                        >
                          {email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-premium">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-lg font-bold text-navy-950">
                    Campus Location Map
                  </h2>
                  <span className="text-xs font-semibold text-slate-500">{address}</span>
                </div>

                {mapUrl ? (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/11]">
                    <iframe
                      title={`${ENV.SCHOOL_NAME} Location Map`}
                      src={mapUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 h-80 flex flex-col items-center justify-center text-center p-6">
                    <MapPin className="w-10 h-10 text-gold-600 mb-2" />
                    <p className="font-bold text-navy-950">{ENV.SCHOOL_NAME}</p>
                    <p className="text-sm text-slate-600 mt-1">
                      {bundleSynced === false
                        ? `${address} • Campus map syncing soon`
                        : address}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
