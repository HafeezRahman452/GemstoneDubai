import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  Circle,
  CircleDot,
  Compass,
  Crown,
  Droplet,
  FlaskConical,
  Gem,
  Gift,
  Headphones,
  Heart,
  Hexagon,
  Layers,
  Link2,
  Palette,
  RectangleVertical,
  Ruler,
  Shapes,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Square,
  Star,
  Sun,
  Tag,
  Triangle,
  User,
  Watch,
  type LucideIcon,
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
  DIFF_BRIDAL_GUIDES_IMAGE,
  DIFF_CRAFTSMANSHIP_IMAGE,
  DIFF_DIAMOND_GUIDES_IMAGE,
  DIFF_ENGAGEMENT_COUPLE_IMAGE,
  DIFF_THREE_STAR_IMAGE,
  FILM_EMERALD_IMAGE,
  FILM_RUBY_IMAGE,
  FILM_SAPPHIRE_IMAGE,
  HERO_IMAGE,
  IMG_EMERALD,
  IMG_PADPARADSCHA,
  IMG_RUBY,
  IMG_SAPPHIRE,
  type GemstoneType,
  type JewelryCategory,
} from '../data/catalog';
import type { ActivePage } from './Navbar';

import type { SettingKind } from '../data/settingsCatalog';

export interface MegaMenuActions {
  onNavigate: (page: ActivePage) => void;
  onFilterGemstone: (type: GemstoneType | 'All', shape?: string, search?: string) => void;
  onFilterJewelry: (category: JewelryCategory | 'All') => void;
  onFilterGifts: (category: JewelryCategory | 'All') => void;
  onOpenSettingsKind: (kind: SettingKind) => void;
  onOpenJournal: () => void;
}

interface MenuLinkItem {
  label: string;
  icon: LucideIcon;
  goldIcon?: boolean;
  onClick: () => void;
  previewTitle?: string;
  previewImage?: string;
}

/* ============================================================================
 * 1. DIAMONDS MEGA-MENU (4-Column Layout with Icons & Portrait Feature Card)
 * ============================================================================ */
export function DiamondsMegaMenu({ actions }: { actions: MegaMenuActions }) {
  const { onNavigate, onFilterGemstone, onFilterJewelry, onOpenSettingsKind, onOpenJournal } = actions;

  const looseDiamonds: MenuLinkItem[] = [
    { label: 'Loose Natural Diamonds', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural') },
    { label: 'Loose Lab-Grown Diamonds', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab') },
    { label: 'Original Type IIa & Heritage', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Original') },
    { label: 'Fancy Color Diamonds', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy') },
    { label: 'Loose Lab Diamond Pair', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab') },
    { label: 'Loose Natural Diamond Pair', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural') },
  ];

  const diamondShapes: MenuLinkItem[] = [
    { label: 'Round', icon: Hexagon, onClick: () => onFilterGemstone('Diamond', 'Round') },
    { label: 'Princess', icon: Square, onClick: () => onFilterGemstone('Diamond', 'Princess') },
    { label: 'Cushion', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'Cushion') },
    { label: 'Emerald', icon: RectangleVertical, onClick: () => onFilterGemstone('Diamond', 'Emerald Cut') },
  ];

  const makeOwnRing: MenuLinkItem[] = [
    { label: 'Start with a Ring Setting', icon: Circle, onClick: () => onOpenSettingsKind('ring') },
    { label: 'Start with a Lab Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab') },
    { label: 'Start with a Lab Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy') },
    { label: 'Start with a Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural') },
    { label: 'Start with a Natural Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy') },
  ];

  const makeOwnEarrings: MenuLinkItem[] = [
    { label: 'Start with an Earring Setting', icon: Sparkles, onClick: () => onFilterJewelry('Earrings') },
    { label: 'Start with a Lab Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab') },
    { label: 'Start with a Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural') },
  ];

  const makeOwnPendant: MenuLinkItem[] = [
    { label: 'Start with a Pendant Setting', icon: Award, onClick: () => onOpenSettingsKind('pendant') },
    { label: 'Start with a Lab Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab') },
    { label: 'Start with a Lab Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy') },
    { label: 'Start with a Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural') },
    { label: 'Start with a Natural Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy') },
  ];

  const presetJewelry: MenuLinkItem[] = [
    { label: 'Lab Diamond Rings', icon: Circle, onClick: () => onFilterJewelry('Engagement Rings') },
    { label: 'Lab Diamond Earrings', icon: Sparkles, onClick: () => onFilterJewelry('Earrings') },
    { label: 'Lab Diamond Pendants', icon: Award, onClick: () => onFilterJewelry('Necklaces') },
    { label: 'Lab Diamond Bracelets', icon: Link2, onClick: () => onFilterJewelry('Bracelets') },
    { label: 'Wedding Rings', icon: Heart, onClick: () => onFilterJewelry('Wedding Bands') },
  ];

  const resources: MenuLinkItem[] = [
    { label: 'Diamond Color', icon: Palette, onClick: onOpenJournal },
    { label: 'Diamond Clarity', icon: Sparkles, onClick: onOpenJournal },
    { label: 'Diamond Certification', icon: ShieldCheck, onClick: onOpenJournal },
    { label: 'Stone Size Help', icon: Ruler, onClick: onOpenJournal },
    { label: 'Talk To Our Expert', icon: Headphones, onClick: () => onNavigate('bespoke') },
    { label: 'Customize Your Ring', icon: Gem, onClick: () => onNavigate('builder') },
    { label: 'Customize Your Earring', icon: Award, onClick: () => onNavigate('bespoke') },
    { label: 'Customize Your Pendant', icon: Star, onClick: () => onNavigate('bespoke') },
  ];

  const renderList = (items: MenuLinkItem[]) => (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <button
              type="button"
              onClick={item.onClick}
              className="group inline-flex items-center gap-2.5 text-[13px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer"
            >
              <Icon
                className={`w-3.5 h-3.5 shrink-0 ${
                  item.goldIcon
                    ? 'text-[#9B7846]'
                    : 'text-[#717975] group-hover:text-[#00271E]'
                }`}
                strokeWidth={1.7}
              />
              <span>{item.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
      {/* Column 1: Loose Diamonds & Shop By Shape */}
      <div className="col-span-3 space-y-7">
        <div>
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3.5">
            Loose Diamonds
          </p>
          {renderList(looseDiamonds)}
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3.5">
            Shop By Shape
          </p>
          {renderList(diamondShapes)}
          <button
            type="button"
            onClick={() => onFilterGemstone('Diamond')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#00271E] border-b border-[#00271E] pb-0.5 hover:text-[#765A2B] hover:border-[#765A2B] transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Column 2: Make Your Own Ring / Earrings / Pendant */}
      <div className="col-span-3 space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3">
            Make Your Own Diamond Ring
          </p>
          {renderList(makeOwnRing)}
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3">
            Make Your Own Diamond Earrings
          </p>
          {renderList(makeOwnEarrings)}
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3">
            Make Your Own Diamond Pendant
          </p>
          {renderList(makeOwnPendant)}
        </div>
      </div>

      {/* Column 3: Diamond Preset Jewelry & Resources */}
      <div className="col-span-3 space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3">
            Diamond Preset Jewelry
          </p>
          {renderList(presetJewelry)}
        </div>
        <div className="border-t border-[#DEDCE2] pt-5">
          <p className="text-xs font-bold tracking-[0.04em] text-[#00271E] mb-3">Resources</p>
          {renderList(resources)}
        </div>
      </div>

      {/* Column 4: Portrait Feature Editorial Card */}
      <div className="col-span-3 flex flex-col justify-between">
        <button
          type="button"
          onClick={() => onFilterGemstone('Diamond', 'All', 'Lab')}
          className="group text-left cursor-pointer flex flex-col h-full justify-between"
        >
          <div className="w-full aspect-[4/5] overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
            <img
              src={HERO_IMAGE}
              alt="Lab and Natural Diamond Fine Jewelry"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="mt-4 pt-3 border-t border-[#EFEDF1] flex items-center justify-between">
            <span className="font-serif text-lg font-medium text-[#00271E]">Lab Diamonds</span>
            <ArrowRight className="w-4 h-4 text-[#00271E] transition-transform group-hover:translate-x-1" />
          </div>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. JEWELRY MEGA-MENU (Interactive Left Rail + 3 Icon Columns + Hover Preview)
 * ============================================================================ */
type JewelryTabKey =
  | 'rings'
  | 'earrings'
  | 'pendants'
  | 'bracelets'
  | 'lab'
  | 'birthstone'
  | 'gemstone'
  | 'custom';

export function JewelryMegaMenu({ actions }: { actions: MegaMenuActions }) {
  const { onNavigate, onFilterGemstone, onFilterJewelry } = actions;
  const [activeTab, setActiveTab] = useState<JewelryTabKey>('rings');
  const [hoveredPreview, setHoveredPreview] = useState<{ title: string; image: string } | null>(
    null
  );

  const sidebarTabs: { key: JewelryTabKey; label: string; defaultTitle: string; defaultImage: string }[] = [
    { key: 'rings', label: 'Rings', defaultTitle: 'Fine Gemstone & Diamond Rings', defaultImage: HERO_IMAGE },
    { key: 'earrings', label: 'Earrings', defaultTitle: 'Matched Gemstone Studs & Drops', defaultImage: FILM_RUBY_IMAGE },
    { key: 'pendants', label: 'Pendants', defaultTitle: 'Heirloom Solitaire & Halo Pendants', defaultImage: ATELIER_IMAGE },
    { key: 'bracelets', label: 'Bracelets', defaultTitle: 'Sapphire & Diamond Tennis Bracelets', defaultImage: FILM_SAPPHIRE_IMAGE },
    { key: 'lab', label: 'Lab Diamond Jewelry', defaultTitle: 'Precision Lab-Grown Suites', defaultImage: ATELIER_IMAGE },
    { key: 'birthstone', label: 'Birthstone Jewelry', defaultTitle: 'Natural Monthly Birthstones', defaultImage: FILM_EMERALD_IMAGE },
    { key: 'gemstone', label: 'Gemstone Jewelry', defaultTitle: 'Certified Colored Stone Creations', defaultImage: FILM_SAPPHIRE_IMAGE },
    { key: 'custom', label: 'Custom Jewelry', defaultTitle: 'One-of-a-Kind Atelier Commissions', defaultImage: ATELIER_IMAGE },
  ];

  const columnsByTab: Record<
    JewelryTabKey,
    { heading: string; items: MenuLinkItem[] }[]
  > = {
    rings: [
      {
        heading: 'MAKE YOUR OWN RINGS',
        items: [
          { label: 'Start with a Ring Setting', icon: SlidersHorizontal, onClick: () => onNavigate('builder'), previewTitle: 'Custom Ring Settings', previewImage: HERO_IMAGE },
          { label: 'Start with a Lab Diamond', icon: FlaskConical, onClick: () => onNavigate('builder'), previewTitle: 'Lab Diamond Engagement Rings', previewImage: ATELIER_IMAGE },
          { label: 'Start with a Lab Color Diamond', icon: FlaskConical, onClick: () => onNavigate('builder'), previewTitle: 'Fancy Color Diamond Rings', previewImage: HERO_IMAGE },
          { label: 'Start with a Natural Diamond', icon: SlidersHorizontal, onClick: () => onNavigate('builder'), previewTitle: 'Natural GIA Diamond Rings', previewImage: ATELIER_IMAGE },
          { label: 'Sapphires', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'Ceylon Sapphire Rings', previewImage: FILM_SAPPHIRE_IMAGE },
          { label: 'Emeralds', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'Colombian Emerald Rings', previewImage: FILM_EMERALD_IMAGE },
          { label: 'Rubies', icon: Gem, onClick: () => onFilterGemstone('Ruby'), previewTitle: 'Burmese Ruby Rings', previewImage: FILM_RUBY_IMAGE },
          { label: 'Tanzanites', icon: Gem, onClick: () => onFilterGemstone('Tanzanite'), previewTitle: 'Merelani Tanzanite Rings', previewImage: FILM_SAPPHIRE_IMAGE },
          { label: 'Aquamarines', icon: Gem, onClick: () => onFilterGemstone('All'), previewTitle: 'Fine Beryl & Aquamarine Rings', previewImage: HERO_IMAGE },
        ],
      },
      {
        heading: 'PRESET NATURAL RINGS',
        items: [
          { label: 'Sapphire Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Sovereign Ceylon Sapphire Ring', previewImage: HERO_IMAGE },
          { label: 'Emerald Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Jardin Colombian Emerald Ring', previewImage: FILM_EMERALD_IMAGE },
          { label: 'Ruby Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Mogok Burmese Ruby Rings', previewImage: FILM_RUBY_IMAGE },
          { label: 'Tanzanite Rings', icon: Gem, onClick: () => onFilterGemstone('Tanzanite'), previewTitle: 'Violet-Blue Tanzanite Rings', previewImage: FILM_SAPPHIRE_IMAGE },
          { label: 'Aquamarine Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Morganite Rings', icon: Gem, onClick: () => onFilterGemstone('Padparadscha') },
          { label: 'Peridot Rings', icon: Gem, onClick: () => onFilterGemstone('Emerald') },
          { label: 'Swiss Topaz Rings', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire') },
        ],
      },
      {
        heading: 'LAB & SHOP BY STYLE',
        items: [
          { label: 'Lab Diamond Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Lab Sapphire Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Lab Emerald Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Lab Ruby Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Solitaire', icon: Gem, onClick: () => onNavigate('builder'), previewTitle: 'Atelier Whisper Solitaire', previewImage: HERO_IMAGE },
          { label: 'Three Stone', icon: Layers, onClick: () => onNavigate('builder'), previewTitle: 'Tapered Baguette Three-Stone', previewImage: ATELIER_IMAGE },
          { label: 'Halo', icon: Sun, onClick: () => onNavigate('builder'), previewTitle: 'Royal Scalloped Diamond Halo', previewImage: HERO_IMAGE },
          { label: "Men's Ring", icon: User, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Brushed Architectural Bands', previewImage: ATELIER_IMAGE },
        ],
      },
    ],
    earrings: [
      {
        heading: 'GEMSTONE EARRINGS',
        items: [
          { label: 'Burmese Ruby Studs', icon: Gem, onClick: () => onFilterJewelry('Earrings') },
          { label: 'Ceylon Sapphire Studs', icon: Gem, onClick: () => onFilterJewelry('Earrings') },
          { label: 'Colombian Emerald Drops', icon: Gem, onClick: () => onFilterJewelry('Earrings') },
          { label: 'Diamond Halo Studs', icon: Sparkles, onClick: () => onFilterJewelry('Earrings') },
        ],
      },
      {
        heading: 'STYLE & SETTING',
        items: [
          { label: 'Classic Four-Prong Studs', icon: CircleDot, onClick: () => onFilterJewelry('Earrings') },
          { label: 'Micro-Pavé Hoops', icon: Circle, onClick: () => onFilterJewelry('Earrings') },
          { label: 'Chandelier & Drop', icon: Award, onClick: () => onFilterJewelry('Earrings') },
        ],
      },
      {
        heading: 'BESPOKE PAIRING',
        items: [
          { label: 'Matched Loose Stone Pairs', icon: Layers, onClick: () => onNavigate('bespoke') },
          { label: 'Custom Earring Commission', icon: SlidersHorizontal, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
    pendants: [
      {
        heading: 'FINE PENDANTS',
        items: [
          { label: 'Sapphire Halo Pendants', icon: Award, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Emerald Drop Necklaces', icon: Gem, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Solitaire Diamond Pendants', icon: Sparkles, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Birthstone Medallions', icon: Star, onClick: () => onFilterJewelry('Necklaces') },
        ],
      },
      {
        heading: 'PRECIOUS CHAINS',
        items: [
          { label: '18K Yellow Gold Chains', icon: Link2, onClick: () => onFilterJewelry('Necklaces') },
          { label: '18K White Gold Chains', icon: Link2, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Platinum 950 Chains', icon: Link2, onClick: () => onFilterJewelry('Necklaces') },
        ],
      },
      {
        heading: 'CUSTOMIZE',
        items: [
          { label: 'Design Your Own Pendant', icon: SlidersHorizontal, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
    bracelets: [
      {
        heading: 'BRACELET STYLES',
        items: [
          { label: 'Ombré Sapphire Tennis', icon: Link2, onClick: () => onFilterJewelry('Bracelets') },
          { label: 'Diamond Tennis Bracelets', icon: Sparkles, onClick: () => onFilterJewelry('Bracelets') },
          { label: 'Stacking Gemstone Bangles', icon: Layers, onClick: () => onFilterJewelry('Bracelets') },
        ],
      },
      {
        heading: 'METALS',
        items: [
          { label: '18K White Gold', icon: Circle, onClick: () => onFilterJewelry('Bracelets') },
          { label: '18K Yellow Gold', icon: Circle, goldIcon: true, onClick: () => onFilterJewelry('Bracelets') },
          { label: 'Platinum 950', icon: Circle, onClick: () => onFilterJewelry('Bracelets') },
        ],
      },
      {
        heading: 'BESPOKE SIZING',
        items: [
          { label: 'Custom Wrist Sizing', icon: Ruler, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
    lab: [
      {
        heading: 'LAB DIAMOND COLLECTIONS',
        items: [
          { label: 'Lab Diamond Engagement', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Lab Eternity Bands', icon: FlaskConical, onClick: () => onFilterJewelry('Wedding Bands') },
          { label: 'Lab Stud Earrings', icon: FlaskConical, onClick: () => onFilterJewelry('Earrings') },
          { label: 'Lab Solitaire Pendants', icon: FlaskConical, onClick: () => onFilterJewelry('Necklaces') },
        ],
      },
      {
        heading: 'LAB COLORED STONES',
        items: [
          { label: 'Lab Royal Sapphires', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire') },
          { label: 'Lab Emeralds', icon: Gem, onClick: () => onFilterGemstone('Emerald') },
          { label: 'Lab Rubies', icon: Gem, onClick: () => onFilterGemstone('Ruby') },
        ],
      },
      {
        heading: 'CUSTOM BUILD',
        items: [
          { label: 'Build a Lab Ring', icon: SlidersHorizontal, onClick: () => onNavigate('builder') },
        ],
      },
    ],
    birthstone: [
      {
        heading: 'SIGNATURE BIRTHSTONES',
        items: [
          { label: 'April · Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond') },
          { label: 'May · Colombian Emerald', icon: Gem, onClick: () => onFilterGemstone('Emerald') },
          { label: 'June · Color-Change Alexandrite', icon: Gem, onClick: () => onFilterGemstone('Alexandrite') },
          { label: 'July · Burmese Ruby', icon: Gem, onClick: () => onFilterGemstone('Ruby') },
          { label: 'September · Ceylon Sapphire', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire') },
          { label: 'December · Merelani Tanzanite', icon: Gem, onClick: () => onFilterGemstone('Tanzanite') },
        ],
      },
      {
        heading: 'BIRTHSTONE FORMATS',
        items: [
          { label: 'Birthstone Rings', icon: Circle, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Birthstone Necklaces', icon: Award, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Birthstone Studs', icon: Sparkles, onClick: () => onFilterJewelry('Earrings') },
        ],
      },
      {
        heading: 'PERSONALIZE',
        items: [
          { label: 'Add Inside Engraving', icon: Star, onClick: () => onNavigate('builder') },
        ],
      },
    ],
    gemstone: [
      {
        heading: 'BY PRECIOUS STONE',
        items: [
          { label: 'Blue Sapphire Jewelry', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire') },
          { label: 'Colombian Emerald Jewelry', icon: Gem, onClick: () => onFilterGemstone('Emerald') },
          { label: 'Burmese Ruby Jewelry', icon: Gem, onClick: () => onFilterGemstone('Ruby') },
          { label: 'Padparadscha Creations', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Padparadscha') },
        ],
      },
      {
        heading: 'HIGH JEWELRY',
        items: [
          { label: 'Lumen Collection', icon: Sun, onClick: () => onFilterJewelry('All') },
          { label: 'Ready-to-Ship Vault', icon: ShieldCheck, onClick: () => onFilterJewelry('All') },
        ],
      },
      {
        heading: 'CERTIFICATION',
        items: [
          { label: 'GIA & Gübelin Dossiers', icon: Award, onClick: () => onFilterGemstone('All') },
        ],
      },
    ],
    custom: [
      {
        heading: 'BESPOKE ATELIER',
        items: [
          { label: '3-Step Ring Builder', icon: SlidersHorizontal, onClick: () => onNavigate('builder') },
          { label: 'Private Gemologist Viewing', icon: Calendar, onClick: () => onNavigate('bespoke') },
          { label: 'Mine-to-Finger Sourcing', icon: Compass, onClick: () => onNavigate('bespoke') },
        ],
      },
      {
        heading: 'HEIRLOOM REDESIGN',
        items: [
          { label: 'Reset a Family Stone', icon: Crown, onClick: () => onNavigate('bespoke') },
          { label: 'Custom CAD Blueprint', icon: Ruler, onClick: () => onNavigate('bespoke') },
        ],
      },
      {
        heading: 'YOUR VAULT',
        items: [
          { label: 'Open Saved Ring Designs', icon: Heart, onClick: () => onNavigate('account') },
        ],
      },
    ],
  };

  const activeMeta = sidebarTabs.find((t) => t.key === activeTab) ?? sidebarTabs[0];
  const currentColumns = columnsByTab[activeTab];
  const previewTitle = hoveredPreview?.title ?? activeMeta.defaultTitle;
  const previewImage = hoveredPreview?.image ?? activeMeta.defaultImage;

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-7 grid grid-cols-12 gap-7">
      {/* Left Interactive Category Rail */}
      <div className="col-span-3 border-r border-[#DEDCE2] pr-5 flex flex-col justify-between">
        <ul className="space-y-1">
          {sidebarTabs.map((tab) => (
            <li key={tab.key}>
              <button
                type="button"
                onMouseEnter={() => {
                  setActiveTab(tab.key);
                  setHoveredPreview(null);
                }}
                onClick={() => {
                  setActiveTab(tab.key);
                  setHoveredPreview(null);
                }}
                className={`w-full text-left px-3.5 py-2.5 text-[13px] transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#00271E]/10 text-[#00271E] font-bold'
                    : 'text-[#2F3033] hover:bg-[#EFEDF1]'
                }`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onFilterJewelry('All')}
          className="mt-6 px-3.5 text-left text-xs font-bold text-[#00271E] hover:text-[#765A2B] transition-colors cursor-pointer"
        >
          Shop All Jewelry &gt;
        </button>
      </div>

      {/* Middle 3-Column Icon Submenu */}
      <div className="col-span-6 grid grid-cols-3 gap-6">
        {currentColumns.map((col) => (
          <div key={col.heading}>
            <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#00271E] mb-3.5">
              {col.heading}
            </p>
            <ul className="space-y-2.5">
              {col.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onMouseEnter={() => {
                        if (item.previewTitle && item.previewImage) {
                          setHoveredPreview({
                            title: item.previewTitle,
                            image: item.previewImage,
                          });
                        }
                      }}
                      onClick={item.onClick}
                      className="group inline-flex items-start gap-2 text-[13px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer leading-snug"
                    >
                      <Icon
                        className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                          item.goldIcon
                            ? 'text-[#9B7846]'
                            : 'text-[#717975] group-hover:text-[#00271E]'
                        }`}
                        strokeWidth={1.7}
                      />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Right Dynamic Hover Preview Card */}
      <div className="col-span-3 pl-2">
        <button
          type="button"
          onClick={() => onFilterJewelry('All')}
          className="group block w-full text-left cursor-pointer"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
            <img
              src={previewImage}
              alt={previewTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <p className="font-serif text-lg font-medium text-[#00271E] mt-3 leading-snug">
            {previewTitle}
          </p>
          <p className="text-xs text-[#717975] mt-1">Hover any category or style to preview</p>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. GIFTS MEGA-MENU (Interactive Left Rail + 2 Icon Columns + Gift Guide Card)
 * ============================================================================ */
type GiftsTabKey =
  | 'top'
  | 'recipient'
  | 'occasion'
  | 'meaning'
  | 'birthstones'
  | 'more'
  | 'guides';

export function GiftsMegaMenu({ actions }: { actions: MegaMenuActions }) {
  const { onNavigate, onFilterGemstone, onFilterGifts: onFilterJewelry, onOpenJournal } = actions;
  const [activeTab, setActiveTab] = useState<GiftsTabKey>('top');

  const sidebarTabs: { key: GiftsTabKey; label: string; guideTitle: string; guideSub: string; guideImage: string }[] = [
    {
      key: 'top',
      label: 'Top Gifts',
      guideTitle: 'The Holiday Gift Guide',
      guideSub: 'Curated fine jewelry gifts — Shop Now',
      guideImage: FILM_RUBY_IMAGE,
    },
    {
      key: 'recipient',
      label: 'Gifts by Recipient',
      guideTitle: 'Heirlooms for Every Collector',
      guideSub: 'Thoughtful colored stones & gold bands',
      guideImage: ATELIER_IMAGE,
    },
    {
      key: 'occasion',
      label: 'Gifts by Occasion',
      guideTitle: 'Celebrate Milestones Forever',
      guideSub: 'Anniversary, bridal & push presents',
      guideImage: HERO_IMAGE,
    },
    {
      key: 'meaning',
      label: 'Gifts with Meaning',
      guideTitle: 'Symbolism in Every Facet',
      guideSub: 'Engraved keepsakes & three-stone suites',
      guideImage: FILM_SAPPHIRE_IMAGE,
    },
    {
      key: 'birthstones',
      label: 'Birthstones by Month',
      guideTitle: 'Natural Monthly Birthstones',
      guideSub: 'Certified earth-mined stones by month',
      guideImage: FILM_EMERALD_IMAGE,
    },
    {
      key: 'more',
      label: 'More Gift Ideas',
      guideTitle: 'Ready-to-Ship Vault Editions',
      guideSub: 'Complimentary insured priority delivery',
      guideImage: ATELIER_IMAGE,
    },
    {
      key: 'guides',
      label: 'Gift Guides',
      guideTitle: 'Gemologist Concierge Advice',
      guideSub: 'Book a private gifting consultation',
      guideImage: HERO_IMAGE,
    },
  ];

  const columnsByTab: Record<GiftsTabKey, { heading: string; items: MenuLinkItem[] }[]> = {
    top: [
      {
        heading: 'TOP GIFTS',
        items: [
          { label: 'Gifts Under $250', icon: Tag, onClick: () => onFilterJewelry('All') },
          { label: 'Gifts Under $500', icon: Tag, onClick: () => onFilterJewelry('All') },
          { label: 'Best Selling Gifts', icon: Sparkles, onClick: () => onFilterJewelry('All') },
          { label: 'Stacking Rings', icon: Layers, onClick: () => onFilterJewelry('Wedding Bands') },
        ],
      },
      {
        heading: 'FEATURED STYLES',
        items: [
          { label: 'Tennis Bracelets', icon: Link2, onClick: () => onFilterJewelry('Bracelets') },
          { label: 'Charms', icon: CircleDot, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Jewelry Sets', icon: Shapes, onClick: () => onFilterJewelry('All') },
          { label: 'Watches', icon: Watch, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
    recipient: [
      {
        heading: 'BY RECIPIENT',
        items: [
          { label: 'Gifts for Her', icon: Heart, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Gifts for Him', icon: User, onClick: () => onFilterJewelry('Wedding Bands') },
          { label: 'Gifts for Mom', icon: Crown, onClick: () => onFilterJewelry('Earrings') },
          { label: 'For Collectors', icon: Gem, onClick: () => onFilterGemstone('All') },
        ],
      },
      {
        heading: 'PRESENTATION',
        items: [
          { label: 'Suede Travel Vault Box', icon: Gift, onClick: () => onFilterJewelry('All') },
          { label: 'Complimentary Engraving', icon: Star, onClick: () => onNavigate('builder') },
        ],
      },
    ],
    occasion: [
      {
        heading: 'MILESTONES',
        items: [
          { label: 'Anniversary Bands', icon: Heart, onClick: () => onFilterJewelry('Wedding Bands') },
          { label: 'Engagement & Proposals', icon: Gem, onClick: () => onNavigate('builder') },
          { label: 'Wedding Day Jewels', icon: Sparkles, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Birthdays & Graduations', icon: Gift, onClick: () => onFilterJewelry('Necklaces') },
        ],
      },
      {
        heading: 'EXPRESS SHIPPING',
        items: [
          { label: 'Ready-to-Ship Gifts', icon: ShieldCheck, onClick: () => onFilterJewelry('All') },
          { label: 'Private Gift Concierge', icon: Headphones, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
    meaning: [
      {
        heading: 'SYMBOLIC DESIGNS',
        items: [
          { label: 'Three-Stone Past Present Future', icon: Layers, onClick: () => onNavigate('builder') },
          { label: 'Royal Halo Keepsakes', icon: Sun, onClick: () => onFilterJewelry('Engagement Rings') },
          { label: 'Personalized Inside Engraving', icon: Star, onClick: () => onNavigate('builder') },
        ],
      },
      {
        heading: 'RARE PROVENANCE',
        items: [
          { label: 'Unheated Heirloom Sapphires', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire') },
          { label: 'Colombian Muzo Emeralds', icon: Gem, onClick: () => onFilterGemstone('Emerald') },
        ],
      },
    ],
    birthstones: [
      {
        heading: 'JAN — JUN',
        items: [
          { label: 'April · Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond') },
          { label: 'May · Colombian Emerald', icon: Gem, onClick: () => onFilterGemstone('Emerald') },
          { label: 'June · Color-Change Alexandrite', icon: Gem, onClick: () => onFilterGemstone('Alexandrite') },
        ],
      },
      {
        heading: 'JUL — DEC',
        items: [
          { label: 'July · Burmese Ruby', icon: Gem, onClick: () => onFilterGemstone('Ruby') },
          { label: 'September · Ceylon Sapphire', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire') },
          { label: 'December · Merelani Tanzanite', icon: Gem, onClick: () => onFilterGemstone('Tanzanite') },
        ],
      },
    ],
    more: [
      {
        heading: 'CURATED IDEAS',
        items: [
          { label: 'Loose Investment Stones', icon: Gem, onClick: () => onFilterGemstone('All') },
          { label: 'Fine Gold Chains & Pendants', icon: Award, onClick: () => onFilterJewelry('Necklaces') },
          { label: 'Everyday Diamond Studs', icon: Sparkles, onClick: () => onFilterJewelry('Earrings') },
        ],
      },
      {
        heading: 'BESPOKE',
        items: [
          { label: 'Commission a Custom Gift', icon: Calendar, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
    guides: [
      {
        heading: 'EDITORIAL GUIDES',
        items: [
          { label: 'Gemstone Buying Guide', icon: Palette, onClick: onOpenJournal },
          { label: 'Ring Size & Fit Guide', icon: Ruler, onClick: onOpenJournal },
          { label: 'Understanding GIA & AGL', icon: ShieldCheck, onClick: onOpenJournal },
        ],
      },
      {
        heading: 'EXPERT HELP',
        items: [
          { label: 'Speak with a Gemologist', icon: Headphones, onClick: () => onNavigate('bespoke') },
        ],
      },
    ],
  };

  const activeMeta = sidebarTabs.find((t) => t.key === activeTab) ?? sidebarTabs[0];
  const currentColumns = columnsByTab[activeTab];

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-7 grid grid-cols-12 gap-8">
      {/* Left Interactive Category Rail */}
      <div className="col-span-3 border-r border-[#DEDCE2] pr-5 flex flex-col justify-between">
        <ul className="space-y-1">
          {sidebarTabs.map((tab) => (
            <li key={tab.key}>
              <button
                type="button"
                onMouseEnter={() => setActiveTab(tab.key)}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full text-left px-3.5 py-2.5 text-[13px] transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#00271E]/10 text-[#00271E] font-bold'
                    : 'text-[#2F3033] hover:bg-[#EFEDF1]'
                }`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onFilterJewelry('All')}
          className="mt-6 px-3.5 text-left text-xs font-bold text-[#00271E] hover:text-[#765A2B] transition-colors cursor-pointer"
        >
          Shop All Gifts &gt;
        </button>
      </div>

      {/* Middle 2-Column Icon Grid */}
      <div className="col-span-6 grid grid-cols-2 gap-8">
        {currentColumns.map((col) => (
          <div key={col.heading}>
            <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#00271E] mb-3.5">
              {col.heading}
            </p>
            <ul className="space-y-2.5">
              {col.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={item.onClick}
                      className="group inline-flex items-center gap-2.5 text-[13px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer"
                    >
                      <Icon
                        className="w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E]"
                        strokeWidth={1.7}
                      />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Right Holiday Gift Guide Card */}
      <div className="col-span-3 pl-2">
        <button
          type="button"
          onClick={() => onFilterJewelry('All')}
          className="group block w-full text-left cursor-pointer"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
            <img
              src={activeMeta.guideImage}
              alt={activeMeta.guideTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <p className="font-serif text-lg font-medium text-[#00271E] mt-3 leading-snug">
            {activeMeta.guideTitle}
          </p>
          <p className="text-xs text-[#717975] mt-1">{activeMeta.guideSub}</p>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. GEMSTONES MEGA-MENU (4 Icon Columns + Full-Bleed Live Hover Showcase)
 * ============================================================================ */
function ShapeCutIcon({ shape }: { shape: string }) {
  const cls = 'w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E] transition-colors';
  switch (shape) {
    case 'Round':
      return <Circle className={cls} strokeWidth={1.6} />;
    case 'Oval':
      return (
        <svg viewBox="0 0 16 16" fill="none" className={cls} aria-hidden="true">
          <ellipse cx="8" cy="8" rx="4.2" ry="6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'Emerald Cut':
      return (
        <svg viewBox="0 0 16 16" fill="none" className={cls} aria-hidden="true">
          <polygon
            points="5,2 11,2 13,4 13,12 11,14 5,14 3,12 3,4"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'Pear':
      return <Droplet className={cls} strokeWidth={1.6} />;
    case 'Heart':
      return <Heart className={cls} strokeWidth={1.6} />;
    case 'Cushion':
      return <Square className={cls} strokeWidth={1.6} />;
    case 'Triangular':
      return <Triangle className={cls} strokeWidth={1.6} />;
    case 'Marquise':
      return (
        <svg viewBox="0 0 16 16" fill="none" className={cls} aria-hidden="true">
          <path
            d="M8 1.5C11.2 4.2 12 6.2 12 8C12 9.8 11.2 11.8 8 14.5C4.8 11.8 4 9.8 4 8C4 6.2 4.8 4.2 8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    default:
      // Asscher stepped square
      return (
        <svg viewBox="0 0 16 16" fill="none" className={cls} aria-hidden="true">
          <polygon
            points="4.5,2.5 11.5,2.5 13.5,4.5 13.5,11.5 11.5,13.5 4.5,13.5 2.5,11.5 2.5,4.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect x="5.5" y="5.5" width="5" height="5" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
  }
}

interface GemstonePreviewState {
  title: string;
  subtitle: string;
  image: string;
  onAction: () => void;
}

export function GemstonesMegaMenu({ actions }: { actions: MegaMenuActions }) {
  const { onFilterGemstone } = actions;

  const defaultPreview: GemstonePreviewState = {
    title: 'Curated Natural Gemstones',
    subtitle: 'Hover any gemstone, shape, color, or birthstone to preview',
    image: HERO_IMAGE,
    onAction: () => onFilterGemstone('All'),
  };

  const [preview, setPreview] = useState<GemstonePreviewState>(defaultPreview);

  const gemstoneTypes: {
    label: string;
    subtitle: string;
    image: string;
    onClick: () => void;
  }[] = [
    { label: 'Ruby', subtitle: 'Unheated Mogok & Mozambique pigeon-blood rubies', image: FILM_RUBY_IMAGE, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Sapphire', subtitle: 'Velvet royal blue Ceylon & Madagascar sapphires', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { label: 'Emerald', subtitle: 'Muzo & Chivor Colombian certified emeralds', image: FILM_EMERALD_IMAGE, onClick: () => onFilterGemstone('Emerald') },
    { label: 'Paraiba', subtitle: 'Rare neon-lagoon tourmaline & collector beryl', image: IMG_SAPPHIRE, onClick: () => onFilterGemstone('All', 'All', 'Blue') },
    { label: 'Chrysoberyl', subtitle: 'Color-change Brazilian Alexandrite & chrysoberyl', image: IMG_EMERALD, onClick: () => onFilterGemstone('Alexandrite') },
    { label: 'Rubellite', subtitle: 'Vivid crimson & raspberry collector stones', image: IMG_RUBY, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Aquamarine', subtitle: 'Crystalline sea-blue beryl & Ceylon corundum', image: IMG_SAPPHIRE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { label: 'Kunzite', subtitle: 'Pastel lotus & rose-hued collector gemstones', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { label: 'Morganite', subtitle: 'Warm peach-pink lotus Padparadscha & morganite', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { label: 'Tourmaline', subtitle: 'Fine natural green & pink collector gemstones', image: FILM_EMERALD_IMAGE, onClick: () => onFilterGemstone('Emerald') },
    { label: 'Spinel', subtitle: 'Unheated fiery red & cobalt gemstones', image: FILM_RUBY_IMAGE, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Tanzanite', subtitle: 'Merelani Block D violet-blue trichroic tanzanite', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('Tanzanite') },
    { label: 'Garnet', subtitle: 'Deep crimson & vivid green collector varieties', image: IMG_RUBY, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Topaz', subtitle: 'Luminous golden & sky-blue fine gemstones', image: HERO_IMAGE, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Imperial Topaz', subtitle: 'Sunlit canary & champagne golden sapphires', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Opal', subtitle: 'Rare play-of-color & collector-grade vault stones', image: ATELIER_IMAGE, onClick: () => onFilterGemstone('All') },
  ];

  const shapes: { label: string; filterShape: string; subtitle: string; image: string }[] = [
    { label: 'Round', filterShape: 'Round', subtitle: 'Precision round brilliant facets for peak fire', image: IMG_SAPPHIRE },
    { label: 'Oval', filterShape: 'Oval', subtitle: 'Graceful elongated ovals in sapphire & padparadscha', image: HERO_IMAGE },
    { label: 'Emerald Cut', filterShape: 'Emerald Cut', subtitle: 'Architectural step-cut halls of mirrors', image: FILM_EMERALD_IMAGE },
    { label: 'Pear', filterShape: 'Pear', subtitle: 'Teardrop Chivor emeralds & bespoke pendant cuts', image: IMG_EMERALD },
    { label: 'Heart', filterShape: 'Cushion', subtitle: 'Romantic collector silhouettes & custom cuts', image: IMG_PADPARADSCHA },
    { label: 'Cushion', filterShape: 'Cushion', subtitle: 'Antique-proportioned Burmese rubies & sapphires', image: FILM_RUBY_IMAGE },
    { label: 'Triangular', filterShape: 'Radiant', subtitle: 'Crisp geometric trillion & radiant facets', image: ATELIER_IMAGE },
    { label: 'Marquise', filterShape: 'Oval', subtitle: 'Regal elongated silhouettes for solitaire rings', image: IMG_SAPPHIRE },
    { label: 'Asscher', filterShape: 'Emerald Cut', subtitle: 'Square step-cut symmetry with deep brilliance', image: FILM_EMERALD_IMAGE },
  ];

  const colors: {
    label: string;
    swatchClass: string;
    subtitle: string;
    image: string;
    onClick: () => void;
  }[] = [
    { label: 'White', swatchClass: 'text-[#9CA3AF]', subtitle: 'D-colorless GIA natural diamonds', image: ATELIER_IMAGE, onClick: () => onFilterGemstone('Diamond') },
    { label: 'Red', swatchClass: 'text-[#B50F2B]', subtitle: 'Pigeon-blood Burmese & Mozambique rubies', image: FILM_RUBY_IMAGE, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Blue', swatchClass: 'text-[#1740A8]', subtitle: 'Royal & cornflower Ceylon blue sapphires', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { label: 'Green', swatchClass: 'text-[#0E7B48]', subtitle: 'Vivid Muzo & Chivor Colombian emeralds', image: FILM_EMERALD_IMAGE, onClick: () => onFilterGemstone('Emerald') },
    { label: 'Yellow', swatchClass: 'text-[#D9A01E]', subtitle: 'Unheated canary Ceylon yellow sapphires', image: HERO_IMAGE, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Purple', swatchClass: 'text-[#5B3FA8]', subtitle: 'Merelani violet-blue tanzanite & alexandrite', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('Tanzanite') },
    { label: 'Orange', swatchClass: 'text-[#D96B43]', subtitle: 'Sunset pinkish-orange lotus Padparadscha', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { label: 'Champagne', swatchClass: 'text-[#9B7846]', subtitle: 'Warm golden & champagne certified stones', image: ATELIER_IMAGE, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Bi-Color', swatchClass: 'text-[#1E6B64]', subtitle: 'Natural color-change Brazilian Alexandrite', image: IMG_EMERALD, onClick: () => onFilterGemstone('Alexandrite') },
    { label: 'Light Blue', swatchClass: 'text-[#5B88F2]', subtitle: 'Luminous cornflower & pastel Ceylon sapphires', image: IMG_SAPPHIRE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { label: 'Multi-Colored', swatchClass: 'text-[#7C2C68]', subtitle: 'Pleochroic & color-shifting collector rarities', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Alexandrite') },
    { label: 'Black', swatchClass: 'text-[#2F3033]', subtitle: 'Deep midnight & architectural heirloom stones', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('All') },
    { label: 'Brown', swatchClass: 'text-[#765A2B]', subtitle: 'Warm cognac & antique earth-toned gemstones', image: HERO_IMAGE, onClick: () => onFilterGemstone('All') },
    { label: 'Peach', swatchClass: 'text-[#E57A63]', subtitle: 'Delicate unheated Ceylon Padparadscha sapphires', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
  ];

  const birthstones: {
    month: string;
    stoneLabel: string;
    image: string;
    onClick: () => void;
  }[] = [
    { month: 'January', stoneLabel: 'January · Deep Crimson Garnet & Ruby', image: IMG_RUBY, onClick: () => onFilterGemstone('Ruby') },
    { month: 'February', stoneLabel: 'February · Royal Violet Tanzanite', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('Tanzanite') },
    { month: 'March', stoneLabel: 'March · Sea-Blue Sapphire & Aquamarine', image: IMG_SAPPHIRE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { month: 'April', stoneLabel: 'April · Natural GIA Certified Diamond', image: ATELIER_IMAGE, onClick: () => onFilterGemstone('Diamond') },
    { month: 'May', stoneLabel: 'May · Muzo Colombian Emerald', image: FILM_EMERALD_IMAGE, onClick: () => onFilterGemstone('Emerald') },
    { month: 'June', stoneLabel: 'June · Color-Change Alexandrite', image: IMG_EMERALD, onClick: () => onFilterGemstone('Alexandrite') },
    { month: 'July', stoneLabel: 'July · Pigeon Blood Burmese Ruby', image: FILM_RUBY_IMAGE, onClick: () => onFilterGemstone('Ruby') },
    { month: 'August', stoneLabel: 'August · Vivid Meadow Green Stones', image: IMG_EMERALD, onClick: () => onFilterGemstone('Emerald') },
    { month: 'September', stoneLabel: 'September · Unheated Ceylon Sapphire', image: FILM_SAPPHIRE_IMAGE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { month: 'October', stoneLabel: 'October · Lotus Padparadscha & Tourmaline', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { month: 'November', stoneLabel: 'November · Canary Yellow Sapphire', image: HERO_IMAGE, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { month: 'December', stoneLabel: 'December · Merelani Violet-Blue Tanzanite', image: IMG_SAPPHIRE, onClick: () => onFilterGemstone('Tanzanite') },
  ];

  return (
    <div
      className="w-full max-w-[1440px] mx-auto grid grid-cols-12"
      onMouseLeave={() => setPreview(defaultPreview)}
    >
      {/* Left Half: 4 Structured Icon Columns */}
      <div className="col-span-7 xl:col-span-6 px-8 py-7 grid grid-cols-4 gap-5 bg-white">
        {/* Column 1: GEMSTONE TYPE */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#00271E] border-b border-[#DEDCE2] pb-2 mb-3">
            Gemstone Type
          </p>
          <ul className="space-y-1.5">
            {gemstoneTypes.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onMouseEnter={() =>
                    setPreview({
                      title: item.label,
                      subtitle: item.subtitle,
                      image: item.image,
                      onAction: item.onClick,
                    })
                  }
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer leading-snug"
                >
                  <Gem
                    className="w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E] transition-colors"
                    strokeWidth={1.6}
                  />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: SHOP BY SHAPE */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#00271E] border-b border-[#DEDCE2] pb-2 mb-3">
            Shop by Shape
          </p>
          <ul className="space-y-1.5">
            {shapes.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onMouseEnter={() =>
                    setPreview({
                      title: `${item.label} Cut Gemstones`,
                      subtitle: item.subtitle,
                      image: item.image,
                      onAction: () => onFilterGemstone('All', item.filterShape),
                    })
                  }
                  onClick={() => onFilterGemstone('All', item.filterShape)}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer leading-snug"
                >
                  <ShapeCutIcon shape={item.label} />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: SHOP BY COLOR */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#00271E] border-b border-[#DEDCE2] pb-2 mb-3">
            Shop by Color
          </p>
          <ul className="space-y-1.5">
            {colors.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onMouseEnter={() =>
                    setPreview({
                      title: `${item.label} Gemstones`,
                      subtitle: item.subtitle,
                      image: item.image,
                      onAction: item.onClick,
                    })
                  }
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer leading-snug"
                >
                  <Palette
                    className={`w-3.5 h-3.5 shrink-0 transition-colors ${item.swatchClass}`}
                    strokeWidth={1.7}
                  />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: BIRTHSTONE */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#00271E] border-b border-[#DEDCE2] pb-2 mb-3">
            Birthstone
          </p>
          <ul className="space-y-1.5">
            {birthstones.map((item) => (
              <li key={item.month}>
                <button
                  type="button"
                  onMouseEnter={() =>
                    setPreview({
                      title: item.stoneLabel,
                      subtitle: 'Certified earth-mined birthstones · Click to explore',
                      image: item.image,
                      onAction: item.onClick,
                    })
                  }
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] transition-colors text-left cursor-pointer leading-snug"
                >
                  <Calendar
                    className="w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E] transition-colors"
                    strokeWidth={1.6}
                  />
                  <span>{item.month}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Half: Full-Bleed Crystal-Clear Live Preview Showcase */}
      <div className="col-span-5 xl:col-span-6 relative overflow-hidden bg-[#040A08] min-h-[430px]">
        <button
          type="button"
          onClick={preview.onAction}
          className="group relative block w-full h-full text-left cursor-pointer"
        >
          <img
            src={preview.image}
            alt={preview.title}
            referrerPolicy="no-referrer"
            decoding="sync"
            className="w-full h-full object-cover object-center contrast-[1.03] saturate-[1.05] transition-transform duration-500 group-hover:scale-[1.02]"
          />
          {/* Minimal bottom gradient strictly behind the caption so gemstone brilliance remains 100% clear */}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#040A08]/85 via-[#040A08]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            <p className="font-serif text-2xl sm:text-[26px] font-medium leading-tight">
              {preview.title}
            </p>
            <p className="text-xs sm:text-[13px] text-white/85 mt-1.5">{preview.subtitle}</p>
          </div>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. ENGAGEMENT & BRIDAL MEGA-MENU (4-Tab Photo Card Gallery + Footer CTA)
 * ============================================================================ */
type EngagementTabKey = 'engagement' | 'gemstone' | 'wedding' | 'difference';

interface EngagementCardItem {
  label: string;
  image: string;
  imageClass?: string;
  onClick: () => void;
}

export function EngagementBridalMegaMenu({ actions }: { actions: MegaMenuActions }) {
  const { onNavigate, onFilterGemstone, onFilterJewelry, onOpenJournal } = actions;
  const [activeTab, setActiveTab] = useState<EngagementTabKey>('engagement');

  const tabs: {
    key: EngagementTabKey;
    label: string;
    gridClass: string;
    cards: EngagementCardItem[];
    footerLead: string;
    footerCta: string;
    onFooterClick: () => void;
  }[] = [
    {
      key: 'engagement',
      label: 'Engagement Rings',
      gridClass: 'max-w-[920px] mx-auto grid-cols-4 gap-6',
      cards: [
        {
          label: 'Natural Diamonds',
          image: BRIDAL_SOLITAIRE_IMAGE,
          onClick: () => onFilterGemstone('Diamond', 'All', 'Natural'),
        },
        {
          label: 'Lab-Grown Diamonds',
          image: BRIDAL_EMERALD_HALO_IMAGE,
          onClick: () => onFilterGemstone('Diamond', 'All', 'Lab'),
        },
        {
          label: 'Moissanite Rings',
          image: HERO_IMAGE,
          onClick: () => onFilterJewelry('Engagement Rings'),
        },
        {
          label: 'Begin a Bespoke Ring',
          image: ATELIER_IMAGE,
          onClick: () => onNavigate('builder'),
        },
      ],
      footerLead: 'Natural diamonds, lab-grown diamonds and considered bridal design.',
      footerCta: 'Explore Engagement & Bridal',
      onFooterClick: () => onNavigate('builder'),
    },
    {
      key: 'gemstone',
      label: 'Gemstone Rings',
      gridClass: 'max-w-[1220px] mx-auto grid-cols-6 gap-5',
      cards: [
        {
          label: 'Ruby Rings',
          image: BRIDAL_RUBY_RING_IMAGE,
          onClick: () => onFilterGemstone('Ruby'),
        },
        {
          label: 'Sapphire Ring',
          image: HERO_IMAGE,
          onClick: () => onFilterGemstone('Blue Sapphire'),
        },
        {
          label: 'Emerald Rings',
          image: BRIDAL_EMERALD_RING_IMAGE,
          onClick: () => onFilterGemstone('Emerald'),
        },
        {
          label: 'Aquamarine Rings',
          image: IMG_SAPPHIRE,
          onClick: () => onFilterGemstone('Blue Sapphire'),
        },
        {
          label: 'Imperial Topaz Ring',
          image: IMG_PADPARADSCHA,
          onClick: () => onFilterGemstone('Yellow Sapphire'),
        },
        {
          label: 'Tanzanite Rings',
          image: FILM_SAPPHIRE_IMAGE,
          onClick: () => onFilterGemstone('Tanzanite'),
        },
      ],
      footerLead: 'Natural colour, selected for character and presence.',
      footerCta: 'Explore Gemstone Engagement Rings',
      onFooterClick: () => onFilterJewelry('Engagement Rings'),
    },
    {
      key: 'wedding',
      label: 'Wedding Bands',
      gridClass: 'max-w-[1120px] mx-auto grid-cols-5 gap-6',
      cards: [
        {
          label: 'Women Wedding Bands',
          image: BRIDAL_WEDDING_BANDS_IMAGE,
          imageClass: 'object-right',
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
        {
          label: "Men's Wedding Bands",
          image: BRIDAL_SOLITAIRE_IMAGE,
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
        {
          label: 'Couples Wedding Bands',
          image: BRIDAL_WEDDING_BANDS_IMAGE,
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
        {
          label: 'Eternity Rings',
          image: ATELIER_IMAGE,
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
        {
          label: 'Gemstone Wedding Bands',
          image: BRIDAL_GEMSTONE_BANDS_IMAGE,
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
      ],
      footerLead: 'Bands created for the years that follow the promise.',
      footerCta: 'Explore Wedding Bands',
      onFooterClick: () => onFilterJewelry('Wedding Bands'),
    },
    {
      key: 'difference',
      label: 'The Gemstone Difference',
      gridClass: 'max-w-[1220px] mx-auto grid-cols-6 gap-5',
      cards: [
        {
          label: 'Engagement & Bridal',
          image: DIFF_ENGAGEMENT_COUPLE_IMAGE,
          imageClass: 'object-top',
          onClick: () => onNavigate('builder'),
        },
        {
          label: 'Bridal Guides',
          image: DIFF_BRIDAL_GUIDES_IMAGE,
          imageClass: 'object-top',
          onClick: onOpenJournal,
        },
        {
          label: 'Craftsmanship',
          image: DIFF_CRAFTSMANSHIP_IMAGE,
          onClick: () => onNavigate('bespoke'),
        },
        {
          label: 'Diamond Guides',
          image: DIFF_DIAMOND_GUIDES_IMAGE,
          onClick: onOpenJournal,
        },
        {
          label: 'The Three-Star Promise',
          image: DIFF_THREE_STAR_IMAGE,
          imageClass: 'object-top',
          onClick: () => onNavigate('bespoke'),
        },
        {
          label: 'Begin Your Bespoke Commission',
          image: DIFF_BESPOKE_COMMISSION_IMAGE,
          onClick: () => onNavigate('bespoke'),
        },
      ],
      footerLead: 'Handpicked. Handcrafted. Heartfelt.',
      footerCta: 'Begin a Private Conversation',
      onFooterClick: () => onNavigate('bespoke'),
    },
  ];

  const currentTab = tabs.find((t) => t.key === activeTab) ?? tabs[0];

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-6 bg-white">
      {/* Top Centered 4-Tab Bar */}
      <div className="flex items-center justify-center gap-8 border-b border-[#DEDCE2] mb-7">
        {tabs.map((tab) => {
          const isCurrent = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              onMouseEnter={() => setActiveTab(tab.key)}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-[13px] tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] ${
                isCurrent
                  ? 'text-[#00271E] font-bold border-[#00271E]'
                  : 'text-[#2F3033] font-medium border-transparent hover:text-[#00271E]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Square Image Gallery Cards */}
      <div className={`grid ${currentTab.gridClass}`}>
        {currentTab.cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={card.onClick}
            className="group flex flex-col items-center text-center cursor-pointer"
          >
            <div className="w-full aspect-square overflow-hidden bg-[#EFEDF1]">
              <img
                src={card.image}
                alt={card.label}
                referrerPolicy="no-referrer"
                decoding="sync"
                className={`w-full h-full object-cover ${
                  card.imageClass ?? 'object-center'
                } transition-transform duration-300 group-hover:scale-[1.04]`}
              />
            </div>
            <span className="mt-3 text-[13px] font-medium text-[#2F3033] group-hover:text-[#00271E] transition-colors leading-snug">
              {card.label}
            </span>
          </button>
        ))}
      </div>

      {/* Bottom Centered Editorial Tagline + Action Link */}
      <div className="mt-7 pt-4 border-t border-[#DEDCE2] flex items-center justify-center gap-2 text-[13px]">
        <span className="text-[#717975]">{currentTab.footerLead}</span>
        <button
          type="button"
          onClick={currentTab.onFooterClick}
          className="inline-flex items-center gap-1 font-bold text-[#00271E] hover:text-[#765A2B] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{currentTab.footerCta}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
