import React, { useState } from 'react';
import {
  Check,
  ImagePlus,
  Package,
  RotateCcw,
  ShoppingBag,
  Trash2,
  Upload,
  X,
  CalendarClock,
} from 'lucide-react';
import { formatBRL, INITIAL_STUDIO_CONFIG } from '../data/initialData';
import {
  AvailabilityStatus,
  BookingRequest,
  BoutiqueCategory,
  BoutiqueProduct,
  GalleryItem,
  PackageItem,
  PhotoPresentation,
  StudioConfig,
} from '../types/crisBronze';

export type AdminTab = 'pacotes' | 'boutique' | 'midia' | 'solicitacoes';

interface AdminPanelModalProps {
  isOpen: boolean;
  initialTab?: AdminTab;
  config: StudioConfig;
  onUpdateConfig: (next: StudioConfig) => void;
  onClose: () => void;
}

const BOUTIQUE_CATEGORIES: BoutiqueCategory[] = [
  'Moda Praia',
  'Saídas de Praia',
  'Acessórios',
  'Autocuidado',
];

const AVAILABILITY_OPTIONS: AvailabilityStatus[] = [
  'Disponível',
  'Sob encomenda',
  'Esgotado',
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  initialTab = 'pacotes',
  config,
  onUpdateConfig,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);

  // Boutique new item state
  const [productName, setProductName] = useState('');
  const [productCategory, setProductCategory] = useState<BoutiqueCategory>('Moda Praia');
  const [productPriceBRL, setProductPriceBRL] = useState('');
  const [productAvailability, setProductAvailability] = useState<AvailabilityStatus>('Disponível');
  const [productImageUrl, setProductImageUrl] = useState('');
  const [productDesc, setProductDesc] = useState('');

  // Gallery new photo state (saved directly to /public/images/cris-bronze/)
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCaption, setGalleryCaption] = useState('');
  const [galleryCategory, setGalleryCategory] = useState<'Bronze' | 'Espaço' | 'Rituais'>('Bronze');
  const [galleryAspect, setGalleryAspect] = useState<'portrait' | 'landscape' | 'square'>('portrait');
  const [galleryImageUrl, setGalleryImageUrl] = useState('');
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [photoFeedback, setPhotoFeedback] = useState<string | null>(null);
  const [selectedBatchFiles, setSelectedBatchFiles] = useState<File[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setPhotoFeedback(null);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handlePackageChange = (
    id: string,
    patch: Partial<PackageItem>
  ) => {
    onUpdateConfig({
      ...config,
      packages: config.packages.map((pkg) =>
        pkg.id === id ? { ...pkg, ...patch } : pkg
      ),
    });
  };

  const handleAddBoutiqueProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseFloat(productPriceBRL.replace(',', '.'));
    if (!productName.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      return;
    }

    const nextProduct: BoutiqueProduct = {
      id: `prod-${Date.now()}`,
      name: productName.trim(),
      category: productCategory,
      priceCents: Math.round(numericPrice * 100),
      availability: productAvailability,
      imageUrl: productImageUrl.trim(),
      description: productDesc.trim(),
    };

    onUpdateConfig({
      ...config,
      boutiqueProducts: [nextProduct, ...config.boutiqueProducts],
    });

    setProductName('');
    setProductPriceBRL('');
    setProductImageUrl('');
    setProductDesc('');
  };

  const handleDirectUploadFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    setUploadingPhotos(true);
    setPhotoFeedback(null);

    try {
      let latestPhotos: GalleryItem[] | null = null;
      const localAdded: GalleryItem[] = [];

      for (const file of fileArray) {
        const dataUrl = await readFileAsDataUrl(file);
        const derivedTitle =
          galleryTitle.trim() ||
          file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() ||
          'Resultado Cris Bronze';

        const response = await fetch('/api/cris-bronze-photos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            mimeType: file.type,
            dataUrl,
            title: fileArray.length === 1 ? derivedTitle : derivedTitle,
            caption: galleryCaption.trim() || 'Fotografia original · Resultado preservado na íntegra',
            category: galleryCategory,
            aspect: galleryAspect,
          }),
        });

        if (response.ok) {
          const payload = (await response.json()) as { photos?: GalleryItem[] };
          if (Array.isArray(payload.photos)) {
            latestPhotos = payload.photos;
          }
        } else {
          // Graceful local fallback preserving exact unmodified file
          localAdded.push({
            id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            title: derivedTitle,
            caption: galleryCaption.trim() || 'Fotografia original · Resultado preservado na íntegra',
            category: galleryCategory,
            aspect: galleryAspect,
            imageUrl: dataUrl,
            isProvisional: false,
            presentation: { brightness: 100, contrast: 100, warmth: 100 },
          });
        }
      }

      if (latestPhotos) {
        onUpdateConfig({ ...config, galleryItems: latestPhotos });
        setPhotoFeedback(
          `${fileArray.length} fotografia(s) original(is) salva(s) diretamente em /public/images/cris-bronze/.`
        );
      } else if (localAdded.length > 0) {
        onUpdateConfig({
          ...config,
          galleryItems: [...localAdded, ...config.galleryItems],
        });
        setPhotoFeedback(`${localAdded.length} fotografia(s) adicionada(s) em visualização local.`);
      }

      setGalleryTitle('');
      setGalleryCaption('');
      setGalleryImageUrl('');
      setSelectedBatchFiles([]);
    } catch {
      setPhotoFeedback('Não foi possível concluir o envio. Verifique o arquivo e tente novamente.');
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedBatchFiles.length > 0) {
      await handleDirectUploadFiles(selectedBatchFiles);
      return;
    }

    if (!galleryTitle.trim() || !galleryImageUrl.trim()) return;

    const nextItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: galleryTitle.trim(),
      caption: galleryCaption.trim() || 'Fotografia original · Resultado preservado na íntegra',
      category: galleryCategory,
      aspect: galleryAspect,
      imageUrl: galleryImageUrl.trim(),
      isProvisional: false,
      presentation: { brightness: 100, contrast: 100, warmth: 100 },
    };

    onUpdateConfig({
      ...config,
      galleryItems: [nextItem, ...config.galleryItems],
    });

    setGalleryTitle('');
    setGalleryCaption('');
    setGalleryImageUrl('');
    setPhotoFeedback('Fotografia publicada na galeria.');
  };

  const handleUpdatePresentation = async (
    item: GalleryItem,
    nextPresentation: PhotoPresentation
  ) => {
    const updatedItems = config.galleryItems.map((g) =>
      g.id === item.id ? { ...g, presentation: nextPresentation } : g
    );
    onUpdateConfig({ ...config, galleryItems: updatedItems });

    if (item.filename) {
      try {
        await fetch(`/api/cris-bronze-photos/${encodeURIComponent(item.filename)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ presentation: nextPresentation }),
        });
      } catch {
        // Local state already updated cleanly
      }
    }
  };

  const handleRemoveGalleryPhoto = async (item: GalleryItem) => {
    if (item.filename) {
      try {
        const res = await fetch(`/api/cris-bronze-photos/${encodeURIComponent(item.filename)}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          const payload = (await res.json()) as { photos?: GalleryItem[] };
          if (Array.isArray(payload.photos)) {
            onUpdateConfig({ ...config, galleryItems: payload.photos });
            return;
          }
        }
      } catch {
        // Fall through to local removal
      }
    }

    onUpdateConfig({
      ...config,
      galleryItems: config.galleryItems.filter((g) => g.id !== item.id),
    });
  };

  const handleUpdateBookingStatus = (
    id: string,
    status: BookingRequest['status']
  ) => {
    onUpdateConfig({
      ...config,
      bookingRequests: config.bookingRequests.map((req) =>
        req.id === id ? { ...req, status } : req
      ),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Painel Administrativo Cris Bronze"
      className="fixed inset-0 z-50 bg-[#1B0F11]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#F5F0E9] text-[#2B1A1C] w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[26px] border border-[#E9DED0] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#650817] text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-[#C58A32]/30">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-[#DFAF63]">
              Administração do Estúdio
            </span>
            <h2 className="font-display text-2xl font-semibold">
              Painel Cris Bronze
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel administrativo"
            className="w-10 h-10 flex items-center justify-center border border-white/25 hover:border-[#DFAF63] hover:text-[#DFAF63] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white px-4 sm:px-6 border-b border-[#650817]/12 flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'pacotes' as const, label: 'Pacotes e Valores', icon: Package },
            { id: 'boutique' as const, label: 'Boutique Feminina', icon: ShoppingBag },
            { id: 'midia' as const, label: 'Logo e Galeria', icon: ImagePlus },
            {
              id: 'solicitacoes' as const,
              label: `Solicitações (${config.bookingRequests.length})`,
              icon: CalendarClock,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-3.5 text-xs font-semibold tracking-wide border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#650817] text-[#650817]'
                    : 'border-transparent text-[#6C5D57] hover:text-[#650817]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#C58A32]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: PACKAGES & PRICING */}
          {activeTab === 'pacotes' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[18px] border border-[#E9DED0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-[#650817] text-sm">
                    Status de confirmação da tabela comercial
                  </h3>
                  <p className="text-xs text-[#6C5D57] mt-1">
                    Ative somente quando os valores definitivos forem validados pela Cris Bronze.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onUpdateConfig({
                      ...config,
                      pricesConfirmed: !config.pricesConfirmed,
                    })
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold uppercase tracking-wider rounded-[12px] transition-colors whitespace-nowrap shrink-0 ${
                    config.pricesConfirmed
                      ? 'bg-[#650817] text-white'
                      : 'bg-[#F5F0E9] text-[#650817] border border-[#E9DED0]'
                  }`}
                >
                  <Check className="w-4 h-4 text-[#C58A32]" />
                  <span>
                    {config.pricesConfirmed
                      ? 'Valores confirmados'
                      : 'Marcar como confirmados'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {config.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-[18px] border border-[#E9DED0] p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#C58A32]">
                        Pacote · {formatBRL(pkg.priceCents)}
                      </span>
                      <label className="inline-flex items-center gap-2 text-xs text-[#6C5D57] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(pkg.highlighted)}
                          onChange={(e) =>
                            handlePackageChange(pkg.id, {
                              highlighted: e.target.checked,
                            })
                          }
                          className="accent-[#650817]"
                        />
                        <span>Destaque</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#6C5D57] mb-1">
                          Título
                        </label>
                        <input
                          type="text"
                          value={pkg.title}
                          onChange={(e) =>
                            handlePackageChange(pkg.id, { title: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#6C5D57] mb-1">
                          Valor (R$)
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={(pkg.priceCents / 100).toFixed(0)}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            handlePackageChange(pkg.id, {
                              priceCents: Number.isNaN(val) ? 0 : Math.round(val * 100),
                            });
                          }}
                          className="w-full px-3 py-2 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px] tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#6C5D57] mb-1">
                        Descrição
                      </label>
                      <textarea
                        rows={2}
                        value={pkg.description}
                        onChange={(e) =>
                          handlePackageChange(pkg.id, {
                            description: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 bg-[#F5F0E9] border border-[#E9DED0] text-xs rounded-[12px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: BOUTIQUE FEMININA */}
          {activeTab === 'boutique' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddBoutiqueProduct}
                className="bg-white rounded-[18px] border border-[#E9DED0] p-5 space-y-4"
              >
                <h3 className="font-display text-xl font-semibold text-[#650817]">
                  Adicionar peça real à Boutique Feminina
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#6C5D57] mb-1">
                      Nome da peça *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex.: Biquíni Cortininha Bordô"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#6C5D57] mb-1">
                      Categoria
                    </label>
                    <select
                      value={productCategory}
                      onChange={(e) =>
                        setProductCategory(e.target.value as BoutiqueCategory)
                      }
                      className="w-full px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                    >
                      {BOUTIQUE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#6C5D57] mb-1">
                      Preço (R$) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="0.01"
                      placeholder="149.90"
                      value={productPriceBRL}
                      onChange={(e) => setProductPriceBRL(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px] tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#6C5D57] mb-1">
                      Disponibilidade
                    </label>
                    <select
                      value={productAvailability}
                      onChange={(e) =>
                        setProductAvailability(e.target.value as AvailabilityStatus)
                      }
                      className="w-full px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                    >
                      {AVAILABILITY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6C5D57] mb-1">
                    Fotografia do produto (upload do dispositivo ou URL)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      placeholder="Cole a URL da imagem ou envie um arquivo ao lado"
                      value={productImageUrl}
                      onChange={(e) => setProductImageUrl(e.target.value)}
                      className="flex-1 px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                    />
                    <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-xs font-semibold text-[#650817] rounded-[12px] cursor-pointer hover:border-[#C58A32] whitespace-nowrap">
                      <Upload className="w-4 h-4 text-[#C58A32]" />
                      <span>Escolher foto</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const dataUrl = await readFileAsDataUrl(file);
                            setProductImageUrl(dataUrl);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#6C5D57] mb-1">
                    Detalhes / Tamanhos (opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex.: Tamanhos P, M e G · Tecido com proteção solar"
                    value={productDesc}
                    onChange={(e) => setProductDesc(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#650817] text-white text-xs font-semibold uppercase tracking-wider rounded-[12px] hover:bg-[#46040F] transition-colors"
                >
                  Adicionar à Boutique
                </button>
              </form>

              {config.boutiqueProducts.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6C5D57]">
                    Peças cadastradas ({config.boutiqueProducts.length})
                  </h4>
                  {config.boutiqueProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-white rounded-[18px] border border-[#E9DED0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#650817]">
                          {prod.name}
                        </p>
                        <p className="text-xs text-[#6C5D57] tabular-nums">
                          {prod.category} · {formatBRL(prod.priceCents)} · {prod.availability}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={prod.availability}
                          onChange={(e) =>
                            onUpdateConfig({
                              ...config,
                              boutiqueProducts: config.boutiqueProducts.map((item) =>
                                item.id === prod.id
                                  ? {
                                      ...item,
                                      availability: e.target.value as AvailabilityStatus,
                                    }
                                  : item
                              ),
                            })
                          }
                          className="px-3 py-1.5 bg-[#F5F0E9] border border-[#E9DED0] text-xs rounded-[12px]"
                        >
                          {AVAILABILITY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateConfig({
                              ...config,
                              boutiqueProducts: config.boutiqueProducts.filter(
                                (item) => item.id !== prod.id
                              ),
                            })
                          }
                          aria-label={`Remover ${prod.name}`}
                          className="p-2 text-[#650817] hover:bg-[#F5F0E9] rounded-[12px]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: LOGO & GALLERY */}
          {activeTab === 'midia' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[18px] border border-[#E9DED0] p-5 space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#650817]">
                  Logotipo Oficial Cris Bronze
                </h3>
                <p className="text-xs text-[#6C5D57] leading-relaxed">
                  Envie o arquivo original da logo Cris Bronze (PNG transparente ou SVG) para exibir
                  a identidade original no topo, na abertura e no rodapé.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="URL da logo oficial ou use o botão enviar"
                    value={config.customLogoUrl}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, customLogoUrl: e.target.value })
                    }
                    className="flex-1 px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#650817] text-white text-xs font-semibold rounded-[12px] cursor-pointer hover:bg-[#46040F] whitespace-nowrap">
                    <Upload className="w-4 h-4 text-[#DFAF63]" />
                    <span>Enviar logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const dataUrl = await readFileAsDataUrl(file);
                          onUpdateConfig({ ...config, customLogoUrl: dataUrl });
                        }
                      }}
                    />
                  </label>
                  {config.customLogoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateConfig({ ...config, customLogoUrl: '' })
                      }
                      className="px-4 py-2.5 border border-[#E9DED0] text-xs text-[#650817] rounded-[12px]"
                    >
                      Remover
                    </button>
                  )}
                </div>
              </div>

              <form
                onSubmit={handleAddGalleryItem}
                className="bg-white rounded-[18px] border border-[#E9DED0] p-5 space-y-4"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#650817]">
                    Enviar fotografias originais para a Galeria de Resultados
                  </h3>
                  <p className="text-xs text-[#6C5D57] mt-1 leading-relaxed">
                    Os arquivos enviados são gravados diretamente em{' '}
                    <span className="font-medium text-[#2B1A1C]">/public/images/cris-bronze/</span>{' '}
                    em formato original, sem filtros generativos, cortes ou alterações nas modelos e
                    marcas de biquíni.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Título da fotografia (opcional ao enviar lote)"
                    value={galleryTitle}
                    onChange={(e) => setGalleryTitle(e.target.value)}
                    className="px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  />
                  <input
                    type="text"
                    placeholder="Legenda discreta (opcional)"
                    value={galleryCaption}
                    onChange={(e) => setGalleryCaption(e.target.value)}
                    className="px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  />
                  <select
                    value={galleryCategory}
                    onChange={(e) =>
                      setGalleryCategory(
                        e.target.value as 'Bronze' | 'Espaço' | 'Rituais'
                      )
                    }
                    className="px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  >
                    <option value="Bronze">Bronze</option>
                    <option value="Espaço">Espaço</option>
                    <option value="Rituais">Rituais</option>
                  </select>
                  <select
                    value={galleryAspect}
                    onChange={(e) =>
                      setGalleryAspect(
                        e.target.value as 'portrait' | 'landscape' | 'square'
                      )
                    }
                    className="px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  >
                    <option value="portrait">Vertical</option>
                    <option value="landscape">Horizontal</option>
                    <option value="square">Quadrada</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Ou informe um caminho em /images/cris-bronze/... se já estiver na pasta"
                    value={galleryImageUrl}
                    onChange={(e) => {
                      setGalleryImageUrl(e.target.value);
                      setSelectedBatchFiles([]);
                    }}
                    className="flex-1 px-3 py-2.5 bg-[#F5F0E9] border border-[#E9DED0] text-sm rounded-[12px]"
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#650817] text-white text-xs font-semibold rounded-[12px] cursor-pointer hover:bg-[#46040F] whitespace-nowrap">
                    <Upload className="w-4 h-4 text-[#DFAF63]" />
                    <span>
                      {selectedBatchFiles.length > 0
                        ? `${selectedBatchFiles.length} arquivo(s) selecionado(s)`
                        : 'Selecionar fotos reais'}
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        if (files.length > 0) {
                          setSelectedBatchFiles(files);
                          setGalleryImageUrl(files.map((f) => f.name).join(', '));
                        }
                      }}
                    />
                  </label>
                </div>

                {photoFeedback && (
                  <p className="text-xs font-medium text-[#650817] bg-[#F5F0E9] border border-[#E9DED0] rounded-[12px] px-3.5 py-2.5">
                    {photoFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={uploadingPhotos}
                  className="px-6 py-3 bg-[#650817] text-white text-xs font-semibold uppercase tracking-wider rounded-[12px] hover:bg-[#46040F] transition-colors disabled:opacity-60"
                >
                  {uploadingPhotos ? 'Salvando originais...' : 'Salvar em /public/images/cris-bronze/'}
                </button>
              </form>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6C5D57]">
                  Fotografias originais publicadas ({config.galleryItems.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {config.galleryItems.map((item) => {
                    const pres: PhotoPresentation = {
                      brightness: item.presentation?.brightness ?? 100,
                      contrast: item.presentation?.contrast ?? 100,
                      warmth: item.presentation?.warmth ?? 100,
                    };
                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-[18px] border border-[#E9DED0] p-3.5 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              style={{
                                filter: `brightness(${pres.brightness}%) contrast(${pres.contrast}%) saturate(${pres.warmth}%)`,
                              }}
                              className="w-12 h-14 object-contain bg-[#F5F0E9] rounded-[10px] border border-[#E9DED0] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#650817] truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#6C5D57] truncate">
                                {item.filename ? `/images/cris-bronze/${item.filename}` : item.category}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryPhoto(item)}
                            aria-label={`Remover ${item.title}`}
                            className="p-2 text-[#650817] hover:bg-[#F5F0E9] rounded-[12px] shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Non-destructive CSS-only presentation controls (never alters original image file) */}
                        <div className="pt-2 border-t border-[#F5F0E9] space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-[#6C5D57]">
                            <span>Ajuste visual não destrutivo (CSS)</span>
                            {(pres.brightness !== 100 ||
                              pres.contrast !== 100 ||
                              pres.warmth !== 100) && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdatePresentation(item, {
                                    brightness: 100,
                                    contrast: 100,
                                    warmth: 100,
                                  })
                                }
                                className="text-[#650817] font-medium hover:underline"
                              >
                                Restaurar 100%
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-[10px] text-[#6C5D57] tabular-nums">
                            <label className="flex flex-col gap-1">
                              <span>Brilho ({pres.brightness}%)</span>
                              <input
                                type="range"
                                min={90}
                                max={115}
                                value={pres.brightness}
                                onChange={(e) =>
                                  handleUpdatePresentation(item, {
                                    ...pres,
                                    brightness: Number(e.target.value),
                                  })
                                }
                                className="accent-[#650817]"
                              />
                            </label>
                            <label className="flex flex-col gap-1">
                              <span>Contraste ({pres.contrast}%)</span>
                              <input
                                type="range"
                                min={95}
                                max={115}
                                value={pres.contrast}
                                onChange={(e) =>
                                  handleUpdatePresentation(item, {
                                    ...pres,
                                    contrast: Number(e.target.value),
                                  })
                                }
                                className="accent-[#650817]"
                              />
                            </label>
                            <label className="flex flex-col gap-1">
                              <span>Tom ({pres.warmth}%)</span>
                              <input
                                type="range"
                                min={95}
                                max={115}
                                value={pres.warmth}
                                onChange={(e) =>
                                  handleUpdatePresentation(item, {
                                    ...pres,
                                    warmth: Number(e.target.value),
                                  })
                                }
                                className="accent-[#650817]"
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BOOKING REQUESTS */}
          {activeTab === 'solicitacoes' && (
            <div className="space-y-4">
              {config.bookingRequests.length === 0 ? (
                <div className="bg-white rounded-[18px] border border-[#E9DED0] p-8 text-center">
                  <p className="font-display text-2xl text-[#650817] mb-1">
                    Nenhuma solicitação registrada neste navegador
                  </p>
                  <p className="text-xs text-[#6C5D57]">
                    As solicitações enviadas pelo formulário de agendamento aparecem aqui para
                    controle local.
                  </p>
                </div>
              ) : (
                config.bookingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white rounded-[18px] border border-[#E9DED0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="font-semibold text-sm text-[#650817]">
                        {req.clientName} · <span className="tabular-nums">{req.phone}</span>
                      </p>
                      <p className="text-xs text-[#2B1A1C]">
                        {req.serviceOrPackage} —{' '}
                        <span className="tabular-nums">
                          {req.date} às {req.time}
                        </span>
                      </p>
                      {req.notes && (
                        <p className="text-xs text-[#6C5D57]">Obs.: {req.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={req.status}
                        onChange={(e) =>
                          handleUpdateBookingStatus(
                            req.id,
                            e.target.value as BookingRequest['status']
                          )
                        }
                        className="px-3 py-1.5 bg-[#F5F0E9] border border-[#E9DED0] text-xs rounded-[12px]"
                      >
                        <option value="Aguardando confirmação">
                          Aguardando confirmação
                        </option>
                        <option value="Confirmado via WhatsApp">
                          Confirmado via WhatsApp
                        </option>
                        <option value="Remarcado">Remarcado</option>
                      </select>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig({
                            ...config,
                            bookingRequests: config.bookingRequests.filter(
                              (item) => item.id !== req.id
                            ),
                          })
                        }
                        aria-label="Remover solicitação"
                        className="p-2 text-[#650817] hover:bg-[#F5F0E9] rounded-[12px]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white px-6 py-4 border-t border-[#E9DED0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] text-[#6C5D57]">
            Alterações salvas localmente no dispositivo para pré-visualização imediata.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onUpdateConfig(INITIAL_STUDIO_CONFIG)}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E9DED0] text-xs font-medium text-[#650817] rounded-[12px] hover:border-[#C58A32]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar padrões</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#650817] text-white text-xs font-semibold uppercase tracking-wider rounded-[12px] hover:bg-[#46040F]"
            >
              Concluir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
