import React, { useState } from 'react';
import { StoreProvider, useStore, type SavedDesignDoc } from './context/StoreContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar, type ActivePage } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { GemstoneCatalogView } from './components/GemstoneCatalogView';
import { RingBuilderView } from './components/RingBuilderView';
import { HighJewelryView } from './components/HighJewelryView';
import { BespokeView } from './components/BespokeView';
import { AccountView } from './components/AccountView';
import { EmeraldJournalSearchView } from './components/EmeraldJournalSearchView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import type {
  GemstoneItem,
  GemstoneType,
  JewelryCategory,
  JewelryPiece,
  MetalKey,
} from './data/catalog';

function GemstoneShell() {
  const { gemstones, ringSettings, toast } = useStore();

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [gemTypeFilter, setGemTypeFilter] = useState<GemstoneType | 'All'>('All');
  const [gemShapeFilter, setGemShapeFilter] = useState<string>('All');
  const [gemSearchFilter, setGemSearchFilter] = useState<string>('');
  const [jewelryCategory, setJewelryCategory] = useState<JewelryCategory | 'All'>('All');

  const [builderGemId, setBuilderGemId] = useState<string>(gemstones[0].id);
  const [builderSettingId, setBuilderSettingId] = useState<string>(ringSettings[0].id);
  const [builderMetal, setBuilderMetal] = useState<MetalKey>('18k-yellow');
  const [builderSize, setBuilderSize] = useState<string>('6');
  const [builderEngraving, setBuilderEngraving] = useState<string>('');

  const [inspectedGem, setInspectedGem] = useState<GemstoneItem | null>(null);
  const [inspectedJewelry, setInspectedJewelry] = useState<JewelryPiece | null>(null);

  const navigate = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterGemstone = (type: GemstoneType | 'All', shape?: string, search?: string) => {
    setGemTypeFilter(type);
    setGemShapeFilter(shape || 'All');
    setGemSearchFilter(search ?? '');
    navigate('gemstones');
  };

  const handleFilterJewelry = (category: JewelryCategory | 'All') => {
    setJewelryCategory(category);
    navigate('jewelry');
  };

  const handleStartRingWithGem = (gem: GemstoneItem) => {
    setBuilderGemId(gem.id);
    navigate('builder');
  };

  const handleLoadSavedDesign = (design: SavedDesignDoc) => {
    setBuilderGemId(design.gemstoneId);
    setBuilderSettingId(design.settingId);
    setBuilderMetal(design.metal);
    setBuilderSize(design.ringSize);
    setBuilderEngraving(design.engraving);
    navigate('builder');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FD] text-[#2F3033]">
      <Navbar
        activePage={activePage}
        activeGemType={gemTypeFilter}
        onNavigate={navigate}
        onFilterGemstone={handleFilterGemstone}
        onFilterJewelry={handleFilterJewelry}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={navigate}
            onFilterGemstone={handleFilterGemstone}
            onInspectGem={setInspectedGem}
            onStartRingWithGem={handleStartRingWithGem}
          />
        )}

        {activePage === 'gemstones' && (
          <GemstoneCatalogView
            initialType={gemTypeFilter}
            initialShape={gemShapeFilter}
            initialSearch={gemSearchFilter}
            onInspectGem={setInspectedGem}
            onStartRingWithGem={handleStartRingWithGem}
            onNavigate={navigate}
          />
        )}

        {activePage === 'builder' && (
          <RingBuilderView
            selectedGemId={builderGemId}
            selectedSettingId={builderSettingId}
            initialMetal={builderMetal}
            initialSize={builderSize}
            initialEngraving={builderEngraving}
            onSelectGemId={setBuilderGemId}
            onSelectSettingId={setBuilderSettingId}
          />
        )}

        {activePage === 'jewelry' && (
          <HighJewelryView
            initialCategory={jewelryCategory}
            onInspectJewelry={setInspectedJewelry}
          />
        )}

        {activePage === 'bespoke' && <BespokeView />}

        {activePage === 'journal' && (
          <EmeraldJournalSearchView
            onInspectGem={setInspectedGem}
            onStartRingWithGem={handleStartRingWithGem}
            onNavigate={navigate}
          />
        )}

        {activePage === 'account' && (
          <AccountView
            onLoadSavedDesign={handleLoadSavedDesign}
            onInspectGem={setInspectedGem}
            onInspectJewelry={setInspectedJewelry}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ProductDetailModal
        gemstone={inspectedGem}
        jewelry={inspectedJewelry}
        onClose={() => {
          setInspectedGem(null);
          setInspectedJewelry(null);
        }}
        onStartRingWithGem={handleStartRingWithGem}
      />

      <CartDrawer onViewAccountOrders={() => navigate('account')} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#00271E] text-white px-5 py-3 text-xs font-medium tracking-[0.04em] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <GemstoneShell />
      </StoreProvider>
    </ErrorBoundary>
  );
}
