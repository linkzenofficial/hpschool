import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Images,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
} from 'lucide-react';
import { api } from '../services/api';
import { useSeo, useJsonLd } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { ENV } from '../config/env';
import { formatDate, stripHtml, isValidImageUrl } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { MediaImage } from '../components/ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../components/ui/FeedbackStates';

export default function GalleryPage() {
  useSeo({
    title: 'Photo & Video Gallery',
    description: `Explore campus photos, cultural celebrations, academic milestones, and event albums at ${ENV.SCHOOL_NAME}, ${ENV.ADDRESS}.`,
    keywords: `${ENV.SCHOOL_NAME} Gallery, Campus Photos, School Events ${ENV.ADDRESS}`,
  });

  const { bundleSynced } = useSchool();
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeAlbum, setActiveAlbum] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const gallerySchema = useMemo(() => {
    if (!albums || albums.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: `${ENV.SCHOOL_NAME} Campus Gallery`,
      url: `${ENV.SITE_URL}/gallery`,
      associatedMedia: albums.slice(0, 12).map((album) => ({
        '@type': 'ImageObject',
        name: album.title,
        description: stripHtml(album.description || album.title),
        contentUrl: album.thumb_image_url || album.images_url?.[0] || undefined,
      })),
    };
  }, [albums]);

  useJsonLd('campus-gallery', gallerySchema);

  const loadGallery = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getGallery();
      setAlbums(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const getAlbumImages = (album) => {
    if (!album) return [];
    const list = Array.isArray(album.images_url)
      ? album.images_url.filter(isValidImageUrl)
      : [];
    if (list.length === 0 && isValidImageUrl(album.thumb_image_url)) {
      return [album.thumb_image_url];
    }
    return list;
  };

  const activeImages = getAlbumImages(activeAlbum);

  useEffect(() => {
    if (!activeAlbum) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveAlbum(null);
      } else if (e.key === 'ArrowRight' && activeImages.length > 1) {
        setActiveIndex((prev) => (prev + 1) % activeImages.length);
      } else if (e.key === 'ArrowLeft' && activeImages.length > 1) {
        setActiveIndex((prev) => (prev - 1 + activeImages.length) % activeImages.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAlbum, activeImages.length]);

  const openAlbum = (album) => {
    setActiveAlbum(album);
    setActiveIndex(0);
  };

  return (
    <div>
      <PageHeader
        badge="Campus Life"
        title="Photo &amp; Video Gallery"
        subtitle="Explore memorable campus events, celebrations, and student milestones."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <SkeletonGrid count={6} />
        ) : bundleSynced === false && albums.length === 0 ? (
          <SyncPendingState />
        ) : albums.length === 0 ? (
          <EmptyState
            icon={Images}
            title="No gallery albums available"
            message="Campus photo albums will appear here once uploaded."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.map((album) => {
              const mediaList = getAlbumImages(album);
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => openAlbum(album)}
                  className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-premium hover:border-gold-400 transition flex flex-col"
                >
                  <MediaImage
                    src={album.thumb_image_url || mediaList[0]}
                    alt={album.title}
                    className="h-56 w-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    fallbackIcon={Camera}
                    fallbackLabel={album.title}
                  >
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy-950/80 text-white text-xs font-bold backdrop-blur-sm">
                      <Images className="w-3.5 h-3.5 text-gold-400" />
                      <span>{mediaList.length}</span>
                    </span>
                  </MediaImage>

                  <div className="p-5 flex-1 flex flex-col">
                    {album.date && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-700 mb-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatDate(album.date)}</span>
                      </div>
                    )}
                    <h2 className="font-sans text-lg font-bold text-navy-950 group-hover:text-royal-700 transition">
                      {album.title}
                    </h2>
                    {album.description && (
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                        {stripHtml(album.description)}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeAlbum && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeAlbum.title}
        >
          <div className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto">
            <div>
              <h2 className="font-heading text-lg sm:text-xl font-bold text-white">
                {activeAlbum.title}
              </h2>
              {activeImages.length > 0 && (
                <p className="text-xs text-slate-300">
                  Photo {activeIndex + 1} of {activeImages.length}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setActiveAlbum(null)}
              aria-label="Close lightbox"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto">
            {activeImages.length === 0 ? (
              <div className="text-center text-slate-300">
                <Camera className="w-12 h-12 mx-auto text-gold-400 mb-2" />
                <p className="text-sm">No images available in this album.</p>
              </div>
            ) : (
              <>
                {activeImages.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + activeImages.length) % activeImages.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-navy-900/80 hover:bg-gold-500 text-white hover:text-navy-950 flex items-center justify-center transition"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}

                <img
                  src={activeImages[activeIndex]}
                  alt={`${activeAlbum.title} - ${activeIndex + 1}`}
                  className="max-h-[65vh] max-w-full rounded-2xl object-contain shadow-2xl"
                />

                {activeImages.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % activeImages.length)
                    }
                    aria-label="Next image"
                    className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-navy-900/80 hover:bg-gold-500 text-white hover:text-navy-950 flex items-center justify-center transition"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                )}
              </>
            )}
          </div>

          {activeImages.length > 1 && (
            <div className="max-w-4xl w-full mx-auto flex items-center justify-center gap-2 overflow-x-auto py-2">
              {activeImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select image ${idx + 1}`}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 transition ${
                    idx === activeIndex
                      ? 'border-gold-400 scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
