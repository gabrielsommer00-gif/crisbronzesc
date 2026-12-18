import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Upload, X } from 'lucide-react';
import { GalleryCategory, GalleryItem, PhotoPresentation } from '../types/crisBronze';
import { SafeImage } from './BrandMark';

interface GallerySectionProps {
  items: GalleryItem[];
  onOpenAdminGallery?: () => void;
}

const CATEGORIES: GalleryCategory[] = ['Todas', 'Bronze', 'Espaço', 'Rituais'];

function buildPresentationStyle(presentation?: PhotoPresentation): React.CSSProperties | undefined {
  if (!presentation) return undefined;
  const b = presentation.brightness ?? 100;
  const c = presentation.contrast ?? 100;
  const w = presentation.warmth ?? 100;
  if (b === 100 && c === 100 && w === 100) return undefined;
  return {
    filter: `brightness(${b}%) contrast(${c}%) saturate(${w}%)`,
  };
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  items,
  onOpenAdminGallery,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Todas');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});

  // Show strictly real, non-provisional photographs (never generic substitutes)
  const realPhotos = items.filter((item) => !item.isProvisional && Boolean(item.imageUrl));

  const filteredItems =
    activeCategory === 'Todas'
      ? realPhotos
      : realPhotos.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const markLoaded = (id: string) => {
    setLoadedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section
      id="galeria"
      className="py-16 sm:py-24 bg-white text-[#2B1A1C] border-y border-[#E9DED0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <span className="block text-xs tracking-[0.2em] uppercase text-[#C58A32] font-semibold mb-2.5">
              Resultados Reais Cris Bronze
            </span>
            <h2
              className="font-display text-[#650817] font-medium leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Galeria de resultados de bronzeamento
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#6C5D57] leading-relaxed">
              Registros originais enviados diretamente pelo estúdio, preservando integralmente as
              marcas de biquíni, proporções e tons reais da pele.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Filtrar galeria por categoria"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#F5F0E9] border border-[#E9DED0] rounded-full"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 min-h-[38px] text-xs font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#650817] text-white'
                        : 'text-[#6C5D57] hover:text-[#650817]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {onOpenAdminGallery && (
              <button
                type="button"
                onClick={onOpenAdminGallery}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-full border border-[#E9DED0] bg-[#F5F0E9] text-xs font-semibold text-[#650817] hover:border-[#C58A32] transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="w-3.5 h-3.5 text-[#C58A32]" />
                <span>Enviar fotos</span>
              </button>
            )}
          </div>
        </div>

        {/* Responsive Real Results Gallery Grid — Preserves original proportions & full tan lines */}
        {filteredItems.length === 0 ? (
          <div className="py-14 px-6 text-center rounded-[24px] border border-[#E9DED0] bg-[#F5F0E9] max-w-2xl mx-auto">
            <p className="font-display text-2xl text-[#650817] mb-2">
              {realPhotos.length === 0
                ? 'Aguardando fotografias originais do estúdio'
                : 'Nenhuma fotografia nesta categoria no momento'}
            </p>
            <p className="text-sm text-[#6C5D57] max-w-md mx-auto">
              As fotografias reais adicionadas em <span className="font-medium text-[#2B1A1C]">/public/images/cris-bronze/</span> ou pelo Painel Administrativo aparecem automaticamente aqui sem alterações.
            </p>
          </div>
        ) : (
          <div
            className={
              filteredItems.length === 1
                ? 'grid grid-cols-1 max-w-md mx-auto'
                : 'grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 items-start'
            }
          >
            {filteredItems.map((item, idx) => {
              const isLoaded = Boolean(loadedIds[item.id]);
              const filterStyle = buildPresentationStyle(item.presentation);

              return (
                <figure
                  key={item.id}
                  className="group relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#F5F0E9] border border-[#E9DED0] p-2 sm:p-3 shadow-[0_10px_28px_-22px_rgba(43,26,28,0.16)]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative flex items-center justify-center w-full min-h-[180px] sm:min-h-[240px] rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#F5F0E9] focus-visible:outline-[#C58A32]"
                    aria-label={`Ampliar fotografia original: ${item.title}`}
                  >
                    {!isLoaded && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-[#F5F0E9] via-[#E9DED0] to-[#F5F0E9] animate-pulse"
                      />
                    )}
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      style={filterStyle}
                      onLoad={() => markLoaded(item.id)}
                      className={`w-full h-auto max-h-[460px] object-contain block transition-all duration-500 group-hover:scale-[1.015] ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      fallbackTitle={item.title}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/92 text-[#650817] flex items-center justify-center shadow-sm opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>

                  {(item.title || item.caption) && (
                    <figcaption className="px-1.5 pt-2.5 pb-1">
                      <p className="font-display text-[17px] sm:text-xl font-medium text-[#650817] leading-tight truncate">
                        {item.title}
                      </p>
                      {item.caption && (
                        <p className="text-[11px] sm:text-xs text-[#6C5D57] mt-0.5 line-clamp-1">
                          {item.caption}
                        </p>
                      )}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-[#6C5D57]">
          Toque ou clique em qualquer fotografia para ampliar em proporção original.
        </p>
      </div>

      {/* Lightbox Modal — Original Uncropped Resolution */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeLightboxItem.title}`}
          className="fixed inset-0 z-50 bg-[#1B0F11]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white mb-4 gap-4">
              <div className="min-w-0">
                <span className="text-xs uppercase tracking-[0.16em] text-[#DFAF63] tabular-nums">
                  {activeLightboxItem.category} · {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualização ampliada"
                className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full border border-white/25 text-white hover:border-[#C58A32] hover:text-[#DFAF63] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[78vh] overflow-hidden rounded-[22px] bg-[#160C0E] border border-white/15 flex items-center justify-center p-2">
              <SafeImage
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                priority
                style={buildPresentationStyle(activeLightboxItem.presentation)}
                className="max-h-[75vh] max-w-full w-auto h-auto object-contain"
                fallbackTitle={activeLightboxItem.title}
              />
            </div>

            <div className="w-full flex items-center justify-between gap-4 mt-4">
              <p className="text-sm text-[#F5F0E9]/85">{activeLightboxItem.caption}</p>
              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Imagem anterior"
                    className="w-11 h-11 flex items-center justify-center rounded-full border border-white/25 text-white hover:border-[#C58A32] hover:text-[#DFAF63] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Próxima imagem"
                    className="w-11 h-11 flex items-center justify-center rounded-full border border-white/25 text-white hover:border-[#C58A32] hover:text-[#DFAF63] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
