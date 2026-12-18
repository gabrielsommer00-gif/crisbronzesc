/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AdminPanelModal, AdminTab } from './components/AdminPanelModal';
import { BookingSection } from './components/BookingSection';
import { BoutiqueSection } from './components/BoutiqueSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationFooterSection } from './components/LocationFooterSection';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { INITIAL_STUDIO_CONFIG, OFFICIAL_HERO_LOGO_URL } from './data/initialData';
import { BookingRequest, GalleryItem, StudioConfig } from './types/crisBronze';

const STORAGE_KEY = 'cris-bronze-studio-config-v1';

function filterRealGalleryItems(items: unknown): GalleryItem[] {
  if (!Array.isArray(items)) return INITIAL_STUDIO_CONFIG.galleryItems;
  const legacyProvisionalIds = new Set(['gal-1', 'gal-2', 'gal-3', 'gal-4', 'gal-5', 'gal-6', 'gal-7', 'gal-8', 'gal-9']);
  const valid = (items as GalleryItem[]).filter(
    (item) => item && !item.isProvisional && !legacyProvisionalIds.has(item.id) && Boolean(item.imageUrl)
  );
  return valid.length > 0 ? valid : INITIAL_STUDIO_CONFIG.galleryItems;
}

function loadStudioConfig(): StudioConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STUDIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StudioConfig>;
    return {
      ...INITIAL_STUDIO_CONFIG,
      ...parsed,
      packages:
        Array.isArray(parsed.packages) && parsed.packages.length > 0
          ? parsed.packages
          : INITIAL_STUDIO_CONFIG.packages,
      galleryItems: filterRealGalleryItems(parsed.galleryItems),
      boutiqueProducts: Array.isArray(parsed.boutiqueProducts)
        ? parsed.boutiqueProducts
        : [],
      bookingRequests: Array.isArray(parsed.bookingRequests)
        ? parsed.bookingRequests
        : [],
    };
  } catch {
    return INITIAL_STUDIO_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(loadStudioConfig);
  const [preselectedOption, setPreselectedOption] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTab>('pacotes');

  useEffect(() => {
    let active = true;
    fetch('/api/cris-bronze-photos')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { photos?: GalleryItem[] } | null) => {
        if (!active || !data || !Array.isArray(data.photos)) return;
        setConfig((prev) => {
          const customLocalOnly = prev.galleryItems.filter(
            (item) => !item.filename && !item.isProvisional && !item.imageUrl.startsWith('/images/cris-bronze/')
          );
          return {
            ...prev,
            galleryItems: [...data.photos!, ...customLocalOnly],
          };
        });
      })
      .catch(() => {
        // Fallback to static DEFAULT_GALLERY already loaded
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [config]);

  const scrollToBookingWithOption = (optionLabel: string) => {
    setPreselectedOption(optionLabel);
    const bookingEl = document.getElementById('agendamento');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddBookingRequest = (request: BookingRequest) => {
    setConfig((prev) => ({
      ...prev,
      bookingRequests: [request, ...prev.bookingRequests],
    }));
  };

  const openAdminAt = (tab: AdminTab) => {
    setAdminInitialTab(tab);
    setAdminOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E9] text-[#2B1A1C]">
      <Header customLogoUrl={config.customLogoUrl} />

      <main className="flex-1">
        {/* Seção 01 — Hero */}
        <HeroSection customLogoUrl={config.customLogoUrl || OFFICIAL_HERO_LOGO_URL} />
        {/* Seção 02 — Experiências */}
        <ServicesSection onSelectService={scrollToBookingWithOption} />
        {/* Seção 03 — Combos */}
        <PackagesSection
          packages={config.packages}
          pricesConfirmed={config.pricesConfirmed}
          onSelectPackage={scrollToBookingWithOption}
        />
        {/* Seção 04 — Boutique Feminina */}
        <BoutiqueSection
          products={config.boutiqueProducts}
          onOpenAdminBoutique={() => openAdminAt('boutique')}
        />
        {/* Seção 05 — Galeria de Resultados Originais */}
        <GallerySection
          items={config.galleryItems}
          onOpenAdminGallery={() => openAdminAt('midia')}
        />
        {/* Seção 06 — Agendamento */}
        <BookingSection
          packages={config.packages}
          preselectedOption={preselectedOption}
          onAddBookingRequest={handleAddBookingRequest}
        />
      </main>

      {/* Seção 07 — Localização e Contato + Rodapé */}
      <LocationFooterSection
        customLogoUrl={config.customLogoUrl}
        onOpenAdmin={() => openAdminAt('pacotes')}
      />

      {/* Botão Flutuante Obrigatório do WhatsApp */}
      <FloatingWhatsApp />

      {/* Painel Administrativo preservado integralmente */}
      <AdminPanelModal
        isOpen={adminOpen}
        initialTab={adminInitialTab}
        config={config}
        onUpdateConfig={setConfig}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
