import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  Compass,
  Crown,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Layers,
  PenTool,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import {
  ATELIER_IMAGE,
  BRIDAL_EMERALD_HALO_IMAGE,
  BRIDAL_EMERALD_RING_IMAGE,
  BRIDAL_GEMSTONE_BANDS_IMAGE,
  BRIDAL_RUBY_RING_IMAGE,
  BRIDAL_SOLITAIRE_IMAGE,
  BRIDAL_WEDDING_BANDS_IMAGE,
  DIFF_BESPOKE_COMMISSION_IMAGE,
  JEWEL_PARAIBA_RING,
  JEWEL_TANZANITE_RING,
  type GemstoneType,
  type JewelryCategory,
} from '../data/catalog';
import catBraceletImg from '../assets/images/cat_bracelet_travertine_1797421274091.jpg';
import catDiamondRingImg from '../assets/images/cat_diamond_ring_travertine_1797421273626.jpg';
import catEarringsImg from '../assets/images/cat_earrings_travertine_1797421273620.jpg';
import catNecklaceImg from '../assets/images/cat_necklace_travertine_1797421271605.jpg';
import mountRingHaloImg from '../assets/images/mount_ring_halo_1797412958556.jpg';
import mountRingSolitaireImg from '../assets/images/mount_ring_solitaire_1797412957252.jpg';
import type { SettingKind } from '../data/settingsCatalog';
import type { ActivePage } from './Navbar';
import type { MobileAccordionKey } from './MobileMenuDrawer';

interface MobileCategoryDropdownProps {
  activeCategory: MobileAccordionKey | null;
  onClose: () => void;
  onNavigate: (page: ActivePage) => void;
  onFilterGemstone: (type: GemstoneType | 'All', shape?: string, search?: string) => void;
  onFilterJewelry: (category: JewelryCategory | 'All', isGifts?: boolean) => void;
  onOpenSettingsKind: (kind: SettingKind) => void;
}

type EngagementSubTab = 'engagement-rings' | 'gemstone-rings' | 'wedding-bands';
type GemstoneSubTab = 'type' | 'shape' | 'color' | 'birthstone';
type DiamondSubTab = 'loose' | 'shape' | 'create' | 'ready';

const HEADER_META: Record<MobileAccordionKey, { kicker: string; title: string }> = {
  engagement: { kicker: 'Engagement & Bridal', title: 'Crafted for Forever' },
  gemstones: { kicker: 'Loose & Rare Gemstones', title: 'Curated Natural Stones' },
  jewelry: { kicker: 'Fine Jewelry', title: 'Heirloom Collections' },
  diamonds: { kicker: 'Natural & Lab Diamonds', title: 'GIA Certified Brilliance' },
  bespoke: { kicker: 'New York Atelier', title: 'Bespoke Commissions' },
  gifts: { kicker: 'Curated Gifting', title: 'Occasions & Birthstones' },
};

export function MobileCategoryDropdown({
  activeCategory,
  onClose,
  onNavigate,
  onFilterGemstone,
  onFilterJewelry,
  onOpenSettingsKind,
}: MobileCategoryDropdownProps) {
  const [engagementTab, setEngagementTab] = useState<EngagementSubTab>('engagement-rings');
  const [gemstoneTab, setGemstoneTab] = useState<GemstoneSubTab>('type');
  const [diamondTab, setDiamondTab] = useState<DiamondSubTab>('loose');

  useEffect(() => {
    if (!activeCategory) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeCategory, onClose]);

  if (!activeCategory) return null;

  const meta = HEADER_META[activeCategory];

  const goNav = (page: ActivePage) => {
    onClose();
    onNavigate(page);
  };

  const goGem = (type: GemstoneType | 'All', shape?: string, search?: string) => {
    onClose();
    onFilterGemstone(type, shape, search);
  };

  const goJewelry = (category: JewelryCategory | 'All', isGifts = false) => {
    onClose();
    onFilterJewelry(category, isGifts);
  };

  const goSettings = (kind: SettingKind) => {
    onClose();
    onOpenSettingsKind(kind);
  };

  return (
    <div className="lg:hidden relative z-40">
      {/* Semi-transparent Backdrop Below Sticky Header */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-x-0 bottom-0 top-[112px] bg-[#001A14]/45 backdrop-blur-[1.5px] z-30"
      />

      {/* Luxury Dropdown Panel */}
      <div
        role="region"
        aria-label={`${meta.kicker} menu`}
        className="absolute left-0 right-0 top-0 z-40 bg-white border-b border-[#DEDCE2] shadow-[0_24px_48px_rgba(0,39,30,0.18)] max-h-[calc(100vh-120px)] overflow-y-auto overscroll-contain"
      >
        <div className="px-4 pt-4 pb-5 space-y-4">
          {/* Panel Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#8B6D38]">
                {meta.kicker}
              </p>
              <h2 className="font-serif text-[21px] font-medium text-[#00271E] leading-tight mt-0.5">
                {meta.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close category menu"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DEDCE2] bg-white hover:border-[#00271E] text-[#2F3033] text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Close</span>
            </button>
          </div>

          {/* ================= 1. ENGAGEMENT & BRIDAL ================= */}
          {activeCategory === 'engagement' && (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5">
                {(
                  [
                    { key: 'engagement-rings', label: 'Engagement Rings' },
                    { key: 'gemstone-rings', label: 'Gemstone Rings' },
                    { key: 'wedding-bands', label: 'Wedding Bands' },
                  ] as { key: EngagementSubTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setEngagementTab(tab.key)}
                    className={`px-3 py-1.5 text-[10.5px] font-bold tracking-[0.07em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      engagementTab === tab.key
                        ? 'bg-[#06291E] text-white border-[#06291E]'
                        : 'bg-white text-[#2F3033] border-[#DEDCE2] hover:border-[#00271E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {engagementTab === 'engagement-rings' && (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        label: 'Natural Diamond',
                        image: BRIDAL_SOLITAIRE_IMAGE,
                        onClick: () => goGem('Diamond', 'All', 'Natural'),
                      },
                      {
                        label: 'Lab Diamond',
                        image: BRIDAL_EMERALD_HALO_IMAGE,
                        onClick: () => goGem('Diamond', 'All', 'Lab-Grown'),
                      },
                      {
                        label: 'Bespoke Rings',
                        image: DIFF_BESPOKE_COMMISSION_IMAGE,
                        onClick: () => goSettings('ring'),
                      },
                      {
                        label: 'Moissanite',
                        image: BRIDAL_EMERALD_RING_IMAGE,
                        onClick: () => goJewelry('Engagement Rings', false),
                      },
                    ].map((card) => (
                      <button
                        key={card.label}
                        type="button"
                        onClick={card.onClick}
                        className="group border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden text-left transition-colors cursor-pointer"
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden bg-[#0E1E19]">
                          <img
                            src={card.image}
                            alt={card.label}
                            referrerPolicy="no-referrer"
                            decoding="sync"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                          />
                        </div>
                        <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                          {card.label}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-y-2.5 gap-x-3">
                    <button
                      type="button"
                      onClick={() => goGem('Diamond', 'Oval')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Oval Solitaires</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goGem('Diamond', 'Emerald Cut')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Emerald Cuts</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goSettings('ring')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Custom Settings</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goNav('bespoke')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Ring Concierge</span>
                    </button>
                  </div>
                </>
              )}

              {engagementTab === 'gemstone-rings' && (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        label: 'Emerald Rings',
                        image: BRIDAL_EMERALD_RING_IMAGE,
                        onClick: () => goGem('Emerald'),
                      },
                      {
                        label: 'Ruby Rings',
                        image: BRIDAL_RUBY_RING_IMAGE,
                        onClick: () => goGem('Ruby'),
                      },
                      {
                        label: 'Paraiba Rings',
                        image: JEWEL_PARAIBA_RING,
                        onClick: () => goGem('Paraiba Tourmaline'),
                      },
                      {
                        label: 'Tanzanite Rings',
                        image: JEWEL_TANZANITE_RING,
                        onClick: () => goGem('Tanzanite'),
                      },
                    ].map((card) => (
                      <button
                        key={card.label}
                        type="button"
                        onClick={card.onClick}
                        className="group border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden text-left transition-colors cursor-pointer"
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden bg-[#0E1E19]">
                          <img
                            src={card.image}
                            alt={card.label}
                            referrerPolicy="no-referrer"
                            decoding="sync"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                          {card.label}
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-y-2.5 gap-x-3">
                    <button
                      type="button"
                      onClick={() => goGem('Blue Sapphire')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Sapphire Rings</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goGem('Padparadscha')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Padparadscha</span>
                    </button>
                  </div>
                </>
              )}

              {engagementTab === 'wedding-bands' && (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        label: 'Diamond Bands',
                        image: BRIDAL_WEDDING_BANDS_IMAGE,
                        onClick: () => goJewelry('Wedding Bands', false),
                      },
                      {
                        label: 'Gemstone Bands',
                        image: BRIDAL_GEMSTONE_BANDS_IMAGE,
                        onClick: () => goJewelry('Wedding Bands', false),
                      },
                    ].map((card) => (
                      <button
                        key={card.label}
                        type="button"
                        onClick={card.onClick}
                        className="group border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden text-left transition-colors cursor-pointer"
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden bg-[#0E1E19]">
                          <img
                            src={card.image}
                            alt={card.label}
                            referrerPolicy="no-referrer"
                            decoding="sync"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                          {card.label}
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-y-2.5 gap-x-3">
                    <button
                      type="button"
                      onClick={() => goJewelry('Wedding Bands', false)}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <InfinityIcon className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Eternity Rings</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goJewelry('Engagement Rings', false)}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Couples Sets</span>
                    </button>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => goSettings('ring')}
                className="w-full py-3 px-4 bg-[#06291E] hover:bg-[#0D3A2C] text-white text-[11px] font-bold tracking-[0.11em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Explore Engagement &amp; Bridal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* ================= 2. LOOSE & RARE GEMSTONES ================= */}
          {activeCategory === 'gemstones' && (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5">
                {(
                  [
                    { key: 'type', label: 'Gemstone Type' },
                    { key: 'shape', label: 'By Shape' },
                    { key: 'color', label: 'By Color' },
                    { key: 'birthstone', label: 'Birthstone' },
                  ] as { key: GemstoneSubTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setGemstoneTab(tab.key)}
                    className={`px-3 py-1.5 text-[10.5px] font-bold tracking-[0.07em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      gemstoneTab === tab.key
                        ? 'bg-[#06291E] text-white border-[#06291E]'
                        : 'bg-white text-[#2F3033] border-[#DEDCE2] hover:border-[#00271E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {gemstoneTab === 'type' && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      {
                        name: 'Emerald',
                        sub: 'Zambia · Muzo',
                        img: '/assets/gems/gem-emerald.png',
                        onClick: () => goGem('Emerald'),
                      },
                      {
                        name: 'Sapphire',
                        sub: 'Ceylon · Royal',
                        img: '/assets/gems/gem-sapphire.png',
                        onClick: () => goGem('Blue Sapphire'),
                      },
                      {
                        name: 'Ruby',
                        sub: 'Burma · Unheated',
                        img: '/assets/gems/gem-ruby.png',
                        onClick: () => goGem('Ruby'),
                      },
                      {
                        name: 'Paraiba',
                        sub: 'Neon Lagoon',
                        img: '/assets/gems/gem-paraiba.png',
                        onClick: () => goGem('Paraiba Tourmaline'),
                      },
                      {
                        name: 'Tanzanite',
                        sub: 'Merelani Vivid',
                        img: '/assets/gems/gem-tanzanite.png',
                        onClick: () => goGem('Tanzanite'),
                      },
                      {
                        name: 'Aquamarine',
                        sub: 'Santa Maria',
                        img: '/assets/gems/gem-aquamarine.png',
                        onClick: () => goGem('Aquamarine'),
                      },
                    ].map((gem) => (
                      <button
                        key={gem.name}
                        type="button"
                        onClick={gem.onClick}
                        className="flex items-center gap-2.5 p-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={gem.img}
                          alt={gem.name}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-semibold text-[#00271E] leading-tight truncate">
                            {gem.name}
                          </p>
                          <p className="text-[10.5px] text-[#6B736F] leading-tight mt-0.5 truncate">
                            {gem.sub}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-y-2.5 gap-x-3">
                    <button
                      type="button"
                      onClick={() => goGem('Padparadscha')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Padparadscha</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goGem('Peridot')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Peridot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goGem('Alexandrite')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Alexandrite</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goGem('Yellow Sapphire')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Yellow Sapphire</span>
                    </button>
                  </div>
                </>
              )}

              {gemstoneTab === 'shape' && (
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Emerald Cut', shape: 'Emerald Cut', icon: '/assets/gems/shape-emerald.png' },
                    { label: 'Oval', shape: 'Oval', icon: '/assets/gems/shape-oval.png' },
                    { label: 'Cushion', shape: 'Cushion', icon: '/assets/gems/shape-cushion.png' },
                    { label: 'Round', shape: 'Round', icon: '/assets/gems/shape-round.png' },
                    { label: 'Pear', shape: 'Pear', icon: '/assets/gems/shape-pear.png' },
                    { label: 'Asscher', shape: 'Asscher', icon: '/assets/gems/shape-asscher.png' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => goGem('All', s.shape)}
                      className="flex flex-col items-center justify-center py-3 px-2 border border-[#E4E1E8] hover:border-[#00271E] bg-[#FCFBFE] cursor-pointer"
                    >
                      <img
                        src={s.icon}
                        alt={s.label}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 object-contain mb-1.5"
                      />
                      <span className="text-[11.5px] font-medium text-[#00271E]">{s.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {gemstoneTab === 'color' && (
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Vivid Green', sub: 'Emerald · Peridot', swatchClass: 'bg-[#047857]', type: 'Emerald' as GemstoneType },
                    { name: 'Royal Blue', sub: 'Ceylon Sapphire', swatchClass: 'bg-[#1D4ED8]', type: 'Blue Sapphire' as GemstoneType },
                    { name: 'Pigeon Blood Red', sub: 'Burmese Ruby', swatchClass: 'bg-[#B91C1C]', type: 'Ruby' as GemstoneType },
                    { name: 'Neon Teal', sub: 'Paraiba Tourmaline', swatchClass: 'bg-[#0891B2]', type: 'Paraiba Tourmaline' as GemstoneType },
                    { name: 'Lotus Sunset', sub: 'Padparadscha', swatchClass: 'bg-[#EA580C]', type: 'Padparadscha' as GemstoneType },
                    { name: 'Violet Blue', sub: 'Merelani Tanzanite', swatchClass: 'bg-[#4338CA]', type: 'Tanzanite' as GemstoneType },
                  ].map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => goGem(c.type)}
                      className="flex items-center gap-2.5 p-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-left cursor-pointer"
                    >
                      <span
                        className={`w-7 h-7 rounded-full shrink-0 border border-black/10 ${c.swatchClass}`}
                      />
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#00271E] truncate">{c.name}</p>
                        <p className="text-[10.5px] text-[#6B736F] truncate">{c.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {gemstoneTab === 'birthstone' && (
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Mar · Aquamarine', img: '/assets/gems/gem-aquamarine.png', type: 'Aquamarine' as GemstoneType },
                    { label: 'May · Emerald', img: '/assets/gems/gem-emerald.png', type: 'Emerald' as GemstoneType },
                    { label: 'July · Ruby', img: '/assets/gems/gem-ruby.png', type: 'Ruby' as GemstoneType },
                    { label: 'Aug · Peridot', img: '/assets/gems/gem-peridot.png', type: 'Peridot' as GemstoneType },
                    { label: 'Sept · Sapphire', img: '/assets/gems/gem-sapphire.png', type: 'Blue Sapphire' as GemstoneType },
                    { label: 'Dec · Tanzanite', img: '/assets/gems/gem-tanzanite.png', type: 'Tanzanite' as GemstoneType },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => goGem(b.type)}
                      className="flex items-center gap-2.5 p-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-left cursor-pointer"
                    >
                      <img
                        src={b.img}
                        alt={b.label}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 object-contain shrink-0"
                      />
                      <span className="text-[12px] font-medium text-[#00271E] truncate">
                        {b.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => goGem('All')}
                className="w-full py-3 px-4 bg-[#06291E] hover:bg-[#0D3A2C] text-white text-[11px] font-bold tracking-[0.11em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Explore All Gemstones</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* ================= 3. FINE JEWELRY ================= */}
          {activeCategory === 'jewelry' && (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    label: 'Cocktail & Rings',
                    image: BRIDAL_EMERALD_RING_IMAGE,
                    onClick: () => goJewelry('Engagement Rings', false),
                  },
                  {
                    label: 'Earrings',
                    image: catEarringsImg,
                    onClick: () => goJewelry('Earrings', false),
                  },
                  {
                    label: 'Pendants',
                    image: catNecklaceImg,
                    onClick: () => goJewelry('Necklaces', false),
                  },
                  {
                    label: 'Bracelets',
                    image: catBraceletImg,
                    onClick: () => goJewelry('Bracelets', false),
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={card.onClick}
                    className="group border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden text-left transition-colors cursor-pointer"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden bg-[#F2F0F4]">
                      <img
                        src={card.image}
                        alt={card.label}
                        referrerPolicy="no-referrer"
                        decoding="sync"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </div>
                    <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                      {card.label}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-y-2.5 gap-x-3">
                <button
                  type="button"
                  onClick={() => goGem('Emerald')}
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                >
                  <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Emerald Jewelry</span>
                </button>
                <button
                  type="button"
                  onClick={() => goGem('Blue Sapphire')}
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                >
                  <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Sapphire Jewelry</span>
                </button>
                <button
                  type="button"
                  onClick={() => goGem('Ruby')}
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                >
                  <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Ruby Jewelry</span>
                </button>
                <button
                  type="button"
                  onClick={() => goJewelry('All', false)}
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>High Jewelry</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => goJewelry('All', false)}
                className="w-full py-3 px-4 bg-[#06291E] hover:bg-[#0D3A2C] text-white text-[11px] font-bold tracking-[0.11em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Explore All Fine Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* ================= 4. NATURAL & LAB DIAMONDS ================= */}
          {activeCategory === 'diamonds' && (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5">
                {(
                  [
                    { key: 'loose', label: 'Loose Diamonds' },
                    { key: 'shape', label: 'By Shape' },
                    { key: 'create', label: 'Create Your Own' },
                    { key: 'ready', label: 'Ready to Ship' },
                  ] as { key: DiamondSubTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setDiamondTab(tab.key)}
                    className={`px-3 py-1.5 text-[10.5px] font-bold tracking-[0.07em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      diamondTab === tab.key
                        ? 'bg-[#06291E] text-white border-[#06291E]'
                        : 'bg-white text-[#2F3033] border-[#DEDCE2] hover:border-[#00271E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {diamondTab === 'loose' && (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        label: 'Natural Diamonds',
                        image: BRIDAL_SOLITAIRE_IMAGE,
                        onClick: () => goGem('Diamond', 'All', 'Natural'),
                      },
                      {
                        label: 'Lab Diamonds',
                        image: catDiamondRingImg,
                        onClick: () => goGem('Diamond', 'All', 'Lab-Grown'),
                      },
                    ].map((card) => (
                      <button
                        key={card.label}
                        type="button"
                        onClick={card.onClick}
                        className="group border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden text-left transition-colors cursor-pointer"
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden bg-[#0E1E19]">
                          <img
                            src={card.image}
                            alt={card.label}
                            referrerPolicy="no-referrer"
                            decoding="sync"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                          {card.label}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => goGem('Diamond', 'All', 'Fancy Color')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Fancy Color</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goGem('Diamond', 'All', 'GIA')}
                      className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                    >
                      <InfinityIcon className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                      <span>Matched Pairs</span>
                    </button>
                  </div>
                </>
              )}

              {diamondTab === 'shape' && (
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Oval', shape: 'Oval', icon: '/assets/gems/shape-oval.png' },
                    { label: 'Round', shape: 'Round', icon: '/assets/gems/shape-round.png' },
                    { label: 'Emerald', shape: 'Emerald Cut', icon: '/assets/gems/shape-emerald.png' },
                    { label: 'Cushion', shape: 'Cushion', icon: '/assets/gems/shape-cushion.png' },
                    { label: 'Pear', shape: 'Pear', icon: '/assets/gems/shape-pear.png' },
                    { label: 'Asscher', shape: 'Asscher', icon: '/assets/gems/shape-asscher.png' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => goGem('Diamond', s.shape)}
                      className="flex flex-col items-center justify-center py-3 px-2 border border-[#E4E1E8] hover:border-[#00271E] bg-[#FCFBFE] cursor-pointer"
                    >
                      <img
                        src={s.icon}
                        alt={s.label}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 object-contain mb-1.5"
                      />
                      <span className="text-[11.5px] font-medium text-[#00271E]">{s.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {diamondTab === 'create' && (
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    {
                      label: 'Start with a Ring',
                      image: mountRingSolitaireImg,
                      onClick: () => goSettings('ring'),
                    },
                    {
                      label: 'Halo Settings',
                      image: mountRingHaloImg,
                      onClick: () => goSettings('ring'),
                    },
                  ].map((card) => (
                    <button
                      key={card.label}
                      type="button"
                      onClick={card.onClick}
                      className="border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden cursor-pointer"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-[#F2F0F4]">
                        <img
                          src={card.image}
                          alt={card.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                        {card.label}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              {diamondTab === 'ready' && (
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    {
                      label: 'GIA Certified',
                      image: BRIDAL_SOLITAIRE_IMAGE,
                      onClick: () => goGem('Diamond', 'All', 'GIA'),
                    },
                    {
                      label: 'Type IIa Rare',
                      image: BRIDAL_EMERALD_HALO_IMAGE,
                      onClick: () => goGem('Diamond', 'All', 'Type IIa'),
                    },
                  ].map((card) => (
                    <button
                      key={card.label}
                      type="button"
                      onClick={card.onClick}
                      className="border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden cursor-pointer"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-[#0E1E19]">
                        <img
                          src={card.image}
                          alt={card.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                        {card.label}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => goGem('Diamond')}
                className="w-full py-3 px-4 bg-[#06291E] hover:bg-[#0D3A2C] text-white text-[11px] font-bold tracking-[0.11em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Explore All Diamonds</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* ================= 5. BESPOKE COMMISSIONS ================= */}
          {activeCategory === 'bespoke' && (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    label: 'Gemstone Rings',
                    image: BRIDAL_EMERALD_RING_IMAGE,
                    onClick: () => goSettings('ring'),
                  },
                  {
                    label: 'Heirloom Redesign',
                    image: ATELIER_IMAGE,
                    onClick: () => goNav('bespoke'),
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={card.onClick}
                    className="group border border-[#E4E1E8] hover:border-[#00271E] bg-white overflow-hidden text-left transition-colors cursor-pointer"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden bg-[#0E1E19]">
                      <img
                        src={card.image}
                        alt={card.label}
                        referrerPolicy="no-referrer"
                        decoding="sync"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="py-2 px-2 text-center text-[12px] font-medium text-[#00271E]">
                      {card.label}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-[#ECEAEF] grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#8B6D38] mb-2">
                    The Process
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <button
                        type="button"
                        onClick={() => goGem('All')}
                        className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                      >
                        <Gem className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                        <span>1. Stone Curation</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => goNav('bespoke')}
                        className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                      >
                        <PenTool className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                        <span>2. 3D CAD Sketch</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => goSettings('ring')}
                        className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                        <span>3. Master Setting</span>
                      </button>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#8B6D38] mb-2">
                    Alloys &amp; Craft
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <button
                        type="button"
                        onClick={() => goSettings('ring')}
                        className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                        <span>Platinum 950</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => goSettings('ring')}
                        className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                      >
                        <Crown className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                        <span>18K Yellow Gold</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => goNav('bespoke')}
                        className="inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                        <span>Consult Atelier</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => goNav('bespoke')}
                className="w-full py-3 px-4 bg-[#06291E] hover:bg-[#0D3A2C] text-white text-[11px] font-bold tracking-[0.11em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Start Bespoke Commission</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* ================= 6. CURATED GIFTING ================= */}
          {activeCategory === 'gifts' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => goJewelry('All', true)}
                  className="flex items-center gap-2 px-3 py-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-[12.5px] font-medium text-[#00271E] cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Anniversaries</span>
                </button>
                <button
                  type="button"
                  onClick={() => goJewelry('Engagement Rings', true)}
                  className="flex items-center gap-2 px-3 py-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-[12.5px] font-medium text-[#00271E] cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Milestones</span>
                </button>
                <button
                  type="button"
                  onClick={() => goJewelry('Earrings', true)}
                  className="flex items-center gap-2 px-3 py-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-[12.5px] font-medium text-[#00271E] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Under $2,500</span>
                </button>
                <button
                  type="button"
                  onClick={() => goJewelry('Necklaces', true)}
                  className="flex items-center gap-2 px-3 py-2.5 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-[12.5px] font-medium text-[#00271E] cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-[#5C6661] shrink-0" />
                  <span>Collector Gifts</span>
                </button>
              </div>

              <div className="pt-1">
                <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#8B6D38] mb-2">
                  Shop by Birthstone
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'May · Emerald', img: '/assets/gems/gem-emerald.png', type: 'Emerald' as GemstoneType },
                    { label: 'July · Ruby', img: '/assets/gems/gem-ruby.png', type: 'Ruby' as GemstoneType },
                    { label: 'Sept · Sapphire', img: '/assets/gems/gem-sapphire.png', type: 'Blue Sapphire' as GemstoneType },
                    { label: 'Mar · Aquamarine', img: '/assets/gems/gem-aquamarine.png', type: 'Aquamarine' as GemstoneType },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => goGem(b.type)}
                      className="flex items-center gap-2 px-2.5 py-2 border border-[#E4E1E8] hover:border-[#00271E] bg-white text-left cursor-pointer"
                    >
                      <img
                        src={b.img}
                        alt={b.label}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 object-contain shrink-0"
                      />
                      <span className="text-[12px] font-medium text-[#00271E] truncate">
                        {b.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => goJewelry('All', true)}
                className="w-full py-3 px-4 bg-[#06291E] hover:bg-[#0D3A2C] text-white text-[11px] font-bold tracking-[0.11em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Explore All Gifts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
