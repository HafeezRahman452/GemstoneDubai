import React, { useMemo, useState } from 'react';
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
  JEWEL_EMERALD_PENDANT,
  JEWEL_PARAIBA_RING,
  JEWEL_PERIDOT_RING,
  JEWEL_RUBY_STUDS,
  JEWEL_TANZANITE_RING,
  type GemstoneType,
  type JewelryCategory,
} from '../data/catalog';
import catBraceletImg from '../assets/images/cat_bracelet_travertine_1797421274091.jpg';
import catDiamondRingImg from '../assets/images/cat_diamond_ring_travertine_1797421273626.jpg';
import catEarringsImg from '../assets/images/cat_earrings_travertine_1797421273620.jpg';
import catNecklaceImg from '../assets/images/cat_necklace_travertine_1797421271605.jpg';
import mountBraceletSolitaireImg from '../assets/images/mount_bracelet_solitaire_1797412960868.jpg';
import mountPendantHaloImg from '../assets/images/mount_pendant_halo_1797412960770.jpg';
import mountPendantSolitaireImg from '../assets/images/mount_pendant_solitaire_1797412960313.jpg';
import mountRingHaloImg from '../assets/images/mount_ring_halo_1797412958556.jpg';
import mountRingSolitaireImg from '../assets/images/mount_ring_solitaire_1797412957252.jpg';
import mountRingThreestoneImg from '../assets/images/mount_ring_threestone_1797412958867.jpg';
import heirloomEmeraldImg from '../assets/images/heirloom_modest_emerald_1797328440671.jpg';
import heirloomRubyImg from '../assets/images/heirloom_modest_ruby_1797328439211.jpg';
import heirloomSapphireImg from '../assets/images/heirloom_modest_sapphire_1797328439647.jpg';
import apptVirtualCallImg from '../assets/images/appt_hero_virtual_call_1797421270508.jpg';
import apptSalonDisplayImg from '../assets/images/appt_salon_display_1797421271767.jpg';
import type { ActivePage } from './Navbar';
import type { SettingKind } from '../data/settingsCatalog';

const RING_CUT_ROUND = '/assets/diamond-rings/ring-round.png';
const RING_CUT_PRINCESS = '/assets/diamond-rings/ring-princess.png';
const RING_CUT_CUSHION = '/assets/diamond-rings/ring-cushion.png';
const RING_CUT_EMERALD = '/assets/diamond-rings/ring-emerald.png';
const RING_CUT_OVAL = '/assets/diamond-rings/ring-oval.png';
const RING_CUT_PEAR = '/assets/diamond-rings/ring-pear.png';
const RING_CUT_RADIANT = '/assets/diamond-rings/ring-radiant.png';
const RING_CUT_MARQUISE = '/assets/diamond-rings/ring-marquise.png';
const RING_CUT_ASSCHER = '/assets/diamond-rings/ring-asscher.png';

const GEM_PNG_AQUAMARINE = '/assets/gems/gem-aquamarine.png';
const GEM_PNG_EMERALD = '/assets/gems/gem-emerald.png';
const GEM_PNG_PADPARADSCHA = '/assets/gems/gem-padparadscha.png';
const GEM_PNG_PARAIBA = '/assets/gems/gem-paraiba.png';
const GEM_PNG_PERIDOT = '/assets/gems/gem-peridot.png';
const GEM_PNG_RUBY = '/assets/gems/gem-ruby.png';
const GEM_PNG_SAPPHIRE = '/assets/gems/gem-sapphire.png';
const GEM_PNG_TANZANITE = '/assets/gems/gem-tanzanite.png';

const SHAPE_PNG_ROUND = '/assets/gems/shape-round.png';
const SHAPE_PNG_OVAL = '/assets/gems/shape-oval.png';
const SHAPE_PNG_EMERALD = '/assets/gems/shape-emerald.png';
const SHAPE_PNG_PEAR = '/assets/gems/shape-pear.png';
const SHAPE_PNG_CUSHION = '/assets/gems/shape-cushion.png';
const SHAPE_PNG_RADIANT = '/assets/gems/shape-radiant.png';
const SHAPE_PNG_MARQUISE = '/assets/gems/shape-marquise.png';
const SHAPE_PNG_ASSCHER = '/assets/gems/shape-asscher.png';
const SHAPE_PNG_PRINCESS = '/assets/gems/shape-princess.png';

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
  previewSubtitle?: string;
  previewImage?: string;
}

const ALL_MEGA_MENU_IMAGES: string[] = Array.from(
  new Set([
    HERO_IMAGE,
    ATELIER_IMAGE,
    FILM_EMERALD_IMAGE,
    FILM_RUBY_IMAGE,
    FILM_SAPPHIRE_IMAGE,
    IMG_EMERALD,
    IMG_PADPARADSCHA,
    IMG_RUBY,
    IMG_SAPPHIRE,
    BRIDAL_SOLITAIRE_IMAGE,
    BRIDAL_EMERALD_HALO_IMAGE,
    BRIDAL_EMERALD_RING_IMAGE,
    BRIDAL_RUBY_RING_IMAGE,
    BRIDAL_WEDDING_BANDS_IMAGE,
    BRIDAL_GEMSTONE_BANDS_IMAGE,
    DIFF_ENGAGEMENT_COUPLE_IMAGE,
    DIFF_BRIDAL_GUIDES_IMAGE,
    DIFF_CRAFTSMANSHIP_IMAGE,
    DIFF_DIAMOND_GUIDES_IMAGE,
    DIFF_THREE_STAR_IMAGE,
    DIFF_BESPOKE_COMMISSION_IMAGE,
    JEWEL_EMERALD_PENDANT,
    JEWEL_RUBY_STUDS,
    JEWEL_PARAIBA_RING,
    JEWEL_TANZANITE_RING,
    JEWEL_PERIDOT_RING,
    catBraceletImg,
    catDiamondRingImg,
    catEarringsImg,
    catNecklaceImg,
    mountBraceletSolitaireImg,
    mountPendantHaloImg,
    mountPendantSolitaireImg,
    mountRingHaloImg,
    mountRingSolitaireImg,
    mountRingThreestoneImg,
    heirloomEmeraldImg,
    heirloomRubyImg,
    heirloomSapphireImg,
    apptVirtualCallImg,
    apptSalonDisplayImg,
    RING_CUT_ROUND,
    RING_CUT_PRINCESS,
    RING_CUT_CUSHION,
    RING_CUT_EMERALD,
    RING_CUT_OVAL,
    RING_CUT_PEAR,
    RING_CUT_RADIANT,
    RING_CUT_MARQUISE,
    RING_CUT_ASSCHER,
    GEM_PNG_AQUAMARINE,
    GEM_PNG_EMERALD,
    GEM_PNG_PADPARADSCHA,
    GEM_PNG_PARAIBA,
    GEM_PNG_PERIDOT,
    GEM_PNG_RUBY,
    GEM_PNG_SAPPHIRE,
    GEM_PNG_TANZANITE,
    SHAPE_PNG_ROUND,
    SHAPE_PNG_OVAL,
    SHAPE_PNG_EMERALD,
    SHAPE_PNG_PEAR,
    SHAPE_PNG_CUSHION,
    SHAPE_PNG_RADIANT,
    SHAPE_PNG_MARQUISE,
    SHAPE_PNG_ASSCHER,
    SHAPE_PNG_PRINCESS,
  ]),
);

const preloadedImageCache = new Map<string, HTMLImageElement>();

/**
 * Eagerly preloads and decodes every mega-menu preview image into GPU bitmap memory
 * so hovering any menu or submenu switches images in a single frame (<16ms) with zero lag.
 */
export function preloadMegaMenuImages(): void {
  if (typeof window === 'undefined') return;
  for (const src of ALL_MEGA_MENU_IMAGES) {
    if (!src || preloadedImageCache.has(src)) continue;
    const img = new window.Image();
    img.decoding = 'async';
    img.src = src;
    preloadedImageCache.set(src, img);
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode errors for interrupted loads
      });
    }
  }
}

function isCutoutAsset(src: string): boolean {
  return src.includes('/assets/diamond-rings/') || src.includes('/assets/gems/');
}

/**
 * Zero-latency GPU-layered preview image container.
 * Mounts every candidate image once and swaps active visibility instantaneously (0ms)
 * without mutating `img.src`, automatically framing transparent gem/ring PNG cutouts
 * on a soft studio ivory surface while keeping editorial JPEGs full-bleed.
 */
function InstantPreviewStage({
  images,
  activeSrc,
  alt,
  imgClassName = 'w-full h-full object-cover object-center',
  darkBackdrop = false,
}: {
  images: string[];
  activeSrc: string;
  alt: string;
  imgClassName?: string;
  darkBackdrop?: boolean;
}) {
  const uniqueImages = useMemo(() => {
    const set = new Set<string>(images);
    if (activeSrc) set.add(activeSrc);
    return Array.from(set);
  }, [images, activeSrc]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {uniqueImages.map((src) => {
        const isActive = src === activeSrc;
        const cutout = isCutoutAsset(src);
        return (
          <div
            key={src}
            aria-hidden={!isActive}
            className={`absolute inset-0 flex items-center justify-center ${
              cutout
                ? darkBackdrop
                  ? 'bg-[radial-gradient(circle_at_center,#12352A_0%,#051510_100%)] p-10'
                  : 'bg-[radial-gradient(circle_at_center,#FFFFFF_0%,#F1EEE7_100%)] p-6'
                : ''
            } ${isActive ? 'opacity-100 z-[2] visible' : 'opacity-0 z-0 invisible pointer-events-none'}`}
          >
            <img
              src={src}
              alt={isActive ? alt : ''}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className={
                cutout
                  ? 'w-full h-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.22)]'
                  : imgClassName
              }
            />
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 1. DIAMONDS MEGA-MENU (4-Column Layout with Icons & Instant Product Previews)
 * ============================================================================ */
export function DiamondsMegaMenu({ actions }: { actions: MegaMenuActions }) {
  const { onNavigate, onFilterGemstone, onFilterJewelry, onOpenSettingsKind, onOpenJournal } = actions;

  const defaultDiamondPreview = {
    title: 'Certified Natural & Lab Diamonds',
    image: catDiamondRingImg,
    onAction: () => onFilterGemstone('Diamond', 'All', 'Lab'),
  };
  const [hoveredPreview, setHoveredPreview] = useState(defaultDiamondPreview);

  const looseDiamonds: MenuLinkItem[] = [
    { label: 'Loose Natural Diamonds', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural'), previewTitle: 'GIA Certified Natural Diamonds', previewImage: SHAPE_PNG_ROUND },
    { label: 'Loose Lab-Grown Diamonds', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab'), previewTitle: 'Precision Lab-Grown Diamonds', previewImage: SHAPE_PNG_OVAL },
    { label: 'Original Type IIa & Heritage', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Original'), previewTitle: 'Type IIa Heritage Diamonds', previewImage: SHAPE_PNG_ASSCHER },
    { label: 'Fancy Color Diamonds', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy'), previewTitle: 'Rare Fancy Color Diamonds', previewImage: IMG_PADPARADSCHA },
    { label: 'Loose Lab Diamond Pair', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab'), previewTitle: 'Matched Lab Diamond Pairs', previewImage: catEarringsImg },
    { label: 'Loose Natural Diamond Pair', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural'), previewTitle: 'Matched Natural Diamond Pairs', previewImage: mountRingThreestoneImg },
  ];

  const diamondShapes: MenuLinkItem[] = [
    { label: 'Round', icon: Hexagon, onClick: () => onFilterGemstone('Diamond', 'Round'), previewTitle: 'Round Brilliant Diamond Ring', previewImage: RING_CUT_ROUND },
    { label: 'Princess', icon: Square, onClick: () => onFilterGemstone('Diamond', 'Princess'), previewTitle: 'Princess Cut Diamond Ring', previewImage: RING_CUT_PRINCESS },
    { label: 'Cushion', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'Cushion'), previewTitle: 'Cushion Cut Diamond Ring', previewImage: RING_CUT_CUSHION },
    { label: 'Emerald', icon: RectangleVertical, onClick: () => onFilterGemstone('Diamond', 'Emerald Cut'), previewTitle: 'Emerald Cut Diamond Ring', previewImage: RING_CUT_EMERALD },
  ];

  const makeOwnRing: MenuLinkItem[] = [
    { label: 'Start with a Ring Setting', icon: Circle, onClick: () => onOpenSettingsKind('ring'), previewTitle: 'Custom Solitaire Ring Settings', previewImage: mountRingSolitaireImg },
    { label: 'Start with a Lab Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab'), previewTitle: 'Build a Lab Diamond Ring', previewImage: RING_CUT_OVAL },
    { label: 'Start with a Lab Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy'), previewTitle: 'Fancy Color Diamond Rings', previewImage: BRIDAL_EMERALD_HALO_IMAGE },
    { label: 'Start with a Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural'), previewTitle: 'Natural GIA Diamond Rings', previewImage: RING_CUT_RADIANT },
    { label: 'Start with a Natural Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy'), previewTitle: 'Collector Halo Diamond Rings', previewImage: mountRingHaloImg },
  ];

  const makeOwnEarrings: MenuLinkItem[] = [
    { label: 'Start with an Earring Setting', icon: Sparkles, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Custom Diamond Drop Earrings', previewImage: catEarringsImg },
    { label: 'Start with a Lab Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab'), previewTitle: 'Lab Diamond Stud Earrings', previewImage: RING_CUT_PEAR },
    { label: 'Start with a Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural'), previewTitle: 'Natural Diamond Heirloom Studs', previewImage: JEWEL_RUBY_STUDS },
  ];

  const makeOwnPendant: MenuLinkItem[] = [
    { label: 'Start with a Pendant Setting', icon: Award, onClick: () => onOpenSettingsKind('pendant'), previewTitle: 'Solitaire Pendant Settings', previewImage: mountPendantSolitaireImg },
    { label: 'Start with a Lab Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Lab'), previewTitle: 'Lab Diamond Solitaire Pendant', previewImage: catNecklaceImg },
    { label: 'Start with a Lab Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy'), previewTitle: 'Halo Diamond Pendants', previewImage: mountPendantHaloImg },
    { label: 'Start with a Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond', 'All', 'Natural'), previewTitle: 'Natural Diamond Necklaces', previewImage: JEWEL_EMERALD_PENDANT },
    { label: 'Start with a Natural Color Diamond', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Diamond', 'All', 'Fancy'), previewTitle: 'Fine Atelier Pendant Suite', previewImage: apptSalonDisplayImg },
  ];

  const presetJewelry: MenuLinkItem[] = [
    { label: 'Lab Diamond Rings', icon: Circle, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Lab Diamond Engagement Rings', previewImage: BRIDAL_SOLITAIRE_IMAGE },
    { label: 'Lab Diamond Earrings', icon: Sparkles, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Diamond Drop & Stud Earrings', previewImage: catEarringsImg },
    { label: 'Lab Diamond Pendants', icon: Award, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Solitaire Diamond Necklaces', previewImage: catNecklaceImg },
    { label: 'Lab Diamond Bracelets', icon: Link2, onClick: () => onFilterJewelry('Bracelets'), previewTitle: 'Diamond Tennis Bracelets', previewImage: catBraceletImg },
    { label: 'Wedding Rings', icon: Heart, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Gold & Diamond Wedding Bands', previewImage: BRIDAL_WEDDING_BANDS_IMAGE },
  ];

  const resources: MenuLinkItem[] = [
    { label: 'Diamond Color', icon: Palette, onClick: onOpenJournal, previewTitle: 'Diamond Color Grading Guide', previewImage: DIFF_DIAMOND_GUIDES_IMAGE },
    { label: 'Diamond Clarity', icon: Sparkles, onClick: onOpenJournal, previewTitle: 'Diamond Clarity & Facets', previewImage: SHAPE_PNG_PRINCESS },
    { label: 'Diamond Certification', icon: ShieldCheck, onClick: onOpenJournal, previewTitle: 'GIA & IGI Certification', previewImage: DIFF_THREE_STAR_IMAGE },
    { label: 'Stone Size Help', icon: Ruler, onClick: onOpenJournal, previewTitle: 'Carat Size & Fit Guide', previewImage: DIFF_BRIDAL_GUIDES_IMAGE },
    { label: 'Talk To Our Expert', icon: Headphones, onClick: () => onNavigate('bespoke'), previewTitle: 'Private Gemologist Consultation', previewImage: apptVirtualCallImg },
    { label: 'Customize Your Ring', icon: Gem, onClick: () => onNavigate('builder'), previewTitle: 'Bespoke Ring Atelier', previewImage: ATELIER_IMAGE },
    { label: 'Customize Your Earring', icon: Award, onClick: () => onNavigate('bespoke'), previewTitle: 'Master Goldsmith Bench', previewImage: DIFF_CRAFTSMANSHIP_IMAGE },
    { label: 'Customize Your Pendant', icon: Star, onClick: () => onNavigate('bespoke'), previewTitle: 'Bespoke Commission Sketching', previewImage: DIFF_BESPOKE_COMMISSION_IMAGE },
  ];

  const diamondPreviewPool = [
    catDiamondRingImg,
    catEarringsImg,
    catNecklaceImg,
    catBraceletImg,
    mountRingSolitaireImg,
    mountRingHaloImg,
    mountRingThreestoneImg,
    mountPendantSolitaireImg,
    mountPendantHaloImg,
    BRIDAL_SOLITAIRE_IMAGE,
    BRIDAL_EMERALD_HALO_IMAGE,
    BRIDAL_WEDDING_BANDS_IMAGE,
    JEWEL_EMERALD_PENDANT,
    JEWEL_RUBY_STUDS,
    IMG_PADPARADSCHA,
    ATELIER_IMAGE,
    DIFF_DIAMOND_GUIDES_IMAGE,
    DIFF_THREE_STAR_IMAGE,
    DIFF_BRIDAL_GUIDES_IMAGE,
    DIFF_CRAFTSMANSHIP_IMAGE,
    DIFF_BESPOKE_COMMISSION_IMAGE,
    apptVirtualCallImg,
    apptSalonDisplayImg,
    RING_CUT_ROUND,
    RING_CUT_PRINCESS,
    RING_CUT_CUSHION,
    RING_CUT_EMERALD,
    RING_CUT_OVAL,
    RING_CUT_PEAR,
    RING_CUT_RADIANT,
    SHAPE_PNG_ROUND,
    SHAPE_PNG_OVAL,
    SHAPE_PNG_ASSCHER,
    SHAPE_PNG_PRINCESS,
  ];

  const renderList = (items: MenuLinkItem[]) => (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <button
              type="button"
              onPointerEnter={() => {
                if (item.previewImage && item.previewTitle) {
                  setHoveredPreview({
                    title: item.previewTitle,
                    image: item.previewImage,
                    onAction: item.onClick,
                  });
                }
              }}
              onClick={item.onClick}
              className="group inline-flex items-center gap-2.5 text-[13px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer"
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
    <div
      className="max-w-[1280px] mx-auto px-8 py-8 grid grid-cols-12 gap-8"
      onMouseLeave={() => setHoveredPreview(defaultDiamondPreview)}
    >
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

      {/* Column 4: Instant Zero-Latency Portrait Feature Editorial Card */}
      <div className="col-span-3 flex flex-col justify-between">
        <button
          type="button"
          onClick={hoveredPreview.onAction}
          className="group text-left cursor-pointer flex flex-col h-full justify-between"
        >
          <div className="w-full aspect-[4/5] overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
            <InstantPreviewStage
              images={diamondPreviewPool}
              activeSrc={hoveredPreview.image}
              alt={hoveredPreview.title}
              imgClassName="w-full h-full object-cover object-center"
            />
          </div>
          <div className="mt-4 pt-3 border-t border-[#EFEDF1] flex items-center justify-between gap-2">
            <span className="font-serif text-lg font-medium text-[#00271E] leading-snug">
              {hoveredPreview.title}
            </span>
            <ArrowRight className="w-4 h-4 text-[#00271E] shrink-0 transition-transform group-hover:translate-x-1" />
          </div>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. JEWELRY MEGA-MENU (Interactive Left Rail + 3 Icon Columns + Exact Previews)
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
    null,
  );

  const sidebarTabs: { key: JewelryTabKey; label: string; defaultTitle: string; defaultImage: string }[] = [
    { key: 'rings', label: 'Rings', defaultTitle: 'Fine Gemstone & Diamond Rings', defaultImage: catDiamondRingImg },
    { key: 'earrings', label: 'Earrings', defaultTitle: 'Matched Gemstone Studs & Drops', defaultImage: catEarringsImg },
    { key: 'pendants', label: 'Pendants', defaultTitle: 'Heirloom Solitaire & Halo Pendants', defaultImage: catNecklaceImg },
    { key: 'bracelets', label: 'Bracelets', defaultTitle: 'Diamond & Gemstone Tennis Bracelets', defaultImage: catBraceletImg },
    { key: 'lab', label: 'Lab Diamond Jewelry', defaultTitle: 'Precision Lab-Grown Suites', defaultImage: BRIDAL_EMERALD_HALO_IMAGE },
    { key: 'birthstone', label: 'Birthstone Jewelry', defaultTitle: 'Natural Monthly Birthstones', defaultImage: JEWEL_EMERALD_PENDANT },
    { key: 'gemstone', label: 'Gemstone Jewelry', defaultTitle: 'Certified Colored Stone Creations', defaultImage: JEWEL_PARAIBA_RING },
    { key: 'custom', label: 'Custom Jewelry', defaultTitle: 'One-of-a-Kind Atelier Commissions', defaultImage: DIFF_BESPOKE_COMMISSION_IMAGE },
  ];

  const columnsByTab: Record<JewelryTabKey, { heading: string; items: MenuLinkItem[] }[]> = {
    rings: [
      {
        heading: 'MAKE YOUR OWN RINGS',
        items: [
          { label: 'Start with a Ring Setting', icon: SlidersHorizontal, onClick: () => onNavigate('builder'), previewTitle: 'Custom Ring Settings', previewImage: mountRingSolitaireImg },
          { label: 'Start with a Lab Diamond', icon: FlaskConical, onClick: () => onNavigate('builder'), previewTitle: 'Lab Diamond Solitaire Ring', previewImage: RING_CUT_OVAL },
          { label: 'Start with a Lab Color Diamond', icon: FlaskConical, onClick: () => onNavigate('builder'), previewTitle: 'Fancy Color Diamond Ring', previewImage: RING_CUT_CUSHION },
          { label: 'Start with a Natural Diamond', icon: SlidersHorizontal, onClick: () => onNavigate('builder'), previewTitle: 'Natural GIA Diamond Ring', previewImage: RING_CUT_ROUND },
          { label: 'Sapphires', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'Ceylon Sapphire Rings', previewImage: FILM_SAPPHIRE_IMAGE },
          { label: 'Emeralds', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'Colombian Emerald Rings', previewImage: FILM_EMERALD_IMAGE },
          { label: 'Rubies', icon: Gem, onClick: () => onFilterGemstone('Ruby'), previewTitle: 'Burmese Ruby Rings', previewImage: FILM_RUBY_IMAGE },
          { label: 'Tanzanites', icon: Gem, onClick: () => onFilterGemstone('Tanzanite'), previewTitle: 'Merelani Tanzanite Rings', previewImage: JEWEL_TANZANITE_RING },
          { label: 'Aquamarines', icon: Gem, onClick: () => onFilterGemstone('Aquamarine'), previewTitle: 'Fine Aquamarine Rings', previewImage: GEM_PNG_AQUAMARINE },
        ],
      },
      {
        heading: 'PRESET NATURAL RINGS',
        items: [
          { label: 'Sapphire Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Sovereign Ceylon Sapphire Ring', previewImage: HERO_IMAGE },
          { label: 'Emerald Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Jardin Colombian Emerald Ring', previewImage: BRIDAL_EMERALD_RING_IMAGE },
          { label: 'Ruby Rings', icon: Gem, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Mogok Burmese Ruby Halo Ring', previewImage: BRIDAL_RUBY_RING_IMAGE },
          { label: 'Tanzanite Rings', icon: Gem, onClick: () => onFilterGemstone('Tanzanite'), previewTitle: 'Violet-Blue Tanzanite Ring', previewImage: JEWEL_TANZANITE_RING },
          { label: 'Aquamarine Rings', icon: Gem, onClick: () => onFilterGemstone('Aquamarine'), previewTitle: 'Crystalline Aquamarine Ring', previewImage: JEWEL_PARAIBA_RING },
          { label: 'Morganite Rings', icon: Gem, onClick: () => onFilterGemstone('Padparadscha'), previewTitle: 'Lotus Padparadscha & Morganite', previewImage: IMG_PADPARADSCHA },
          { label: 'Peridot Rings', icon: Gem, onClick: () => onFilterGemstone('Peridot'), previewTitle: 'Vivid Meadow Peridot Ring', previewImage: JEWEL_PERIDOT_RING },
          { label: 'Swiss Topaz Rings', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'Ocean-Blue Gemstone Ring', previewImage: IMG_SAPPHIRE },
        ],
      },
      {
        heading: 'LAB & SHOP BY STYLE',
        items: [
          { label: 'Lab Diamond Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Lab Diamond Engagement Ring', previewImage: BRIDAL_SOLITAIRE_IMAGE },
          { label: 'Lab Sapphire Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Royal Blue Lab Sapphire Ring', previewImage: heirloomSapphireImg },
          { label: 'Lab Emerald Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Vivid Lab Emerald Ring', previewImage: heirloomEmeraldImg },
          { label: 'Lab Ruby Rings', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Crimson Lab Ruby Ring', previewImage: heirloomRubyImg },
          { label: 'Solitaire', icon: Gem, onClick: () => onNavigate('builder'), previewTitle: 'Atelier Whisper Solitaire', previewImage: mountRingSolitaireImg },
          { label: 'Three Stone', icon: Layers, onClick: () => onNavigate('builder'), previewTitle: 'Tapered Baguette Three-Stone', previewImage: mountRingThreestoneImg },
          { label: 'Halo', icon: Sun, onClick: () => onNavigate('builder'), previewTitle: 'Royal Scalloped Diamond Halo', previewImage: mountRingHaloImg },
          { label: "Men's Ring", icon: User, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Brushed Architectural Bands', previewImage: BRIDAL_WEDDING_BANDS_IMAGE },
        ],
      },
    ],
    earrings: [
      {
        heading: 'GEMSTONE EARRINGS',
        items: [
          { label: 'Burmese Ruby Studs', icon: Gem, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Burmese Ruby & Diamond Studs', previewImage: JEWEL_RUBY_STUDS },
          { label: 'Ceylon Sapphire Studs', icon: Gem, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Ceylon Blue Sapphire Studs', previewImage: GEM_PNG_SAPPHIRE },
          { label: 'Colombian Emerald Drops', icon: Gem, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Colombian Emerald Drop Earrings', previewImage: GEM_PNG_EMERALD },
          { label: 'Diamond Halo Studs', icon: Sparkles, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Diamond Halo Drop Earrings', previewImage: catEarringsImg },
        ],
      },
      {
        heading: 'STYLE & SETTING',
        items: [
          { label: 'Classic Four-Prong Studs', icon: CircleDot, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Four-Prong Solitaire Studs', previewImage: JEWEL_RUBY_STUDS },
          { label: 'Micro-Pavé Hoops', icon: Circle, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Micro-Pavé Diamond Hoops', previewImage: catEarringsImg },
          { label: 'Chandelier & Drop', icon: Award, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Heirloom Chandelier Drops', previewImage: apptSalonDisplayImg },
        ],
      },
      {
        heading: 'BESPOKE PAIRING',
        items: [
          { label: 'Matched Loose Stone Pairs', icon: Layers, onClick: () => onNavigate('bespoke'), previewTitle: 'Gemologist-Matched Stone Pairs', previewImage: DIFF_DIAMOND_GUIDES_IMAGE },
          { label: 'Custom Earring Commission', icon: SlidersHorizontal, onClick: () => onNavigate('bespoke'), previewTitle: 'Bespoke Earring Consultation', previewImage: apptVirtualCallImg },
        ],
      },
    ],
    pendants: [
      {
        heading: 'FINE PENDANTS',
        items: [
          { label: 'Sapphire Halo Pendants', icon: Award, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Royal Sapphire Halo Pendant', previewImage: mountPendantHaloImg },
          { label: 'Emerald Drop Necklaces', icon: Gem, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Colombian Emerald Pendant', previewImage: JEWEL_EMERALD_PENDANT },
          { label: 'Solitaire Diamond Pendants', icon: Sparkles, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Solitaire Diamond Necklace', previewImage: catNecklaceImg },
          { label: 'Birthstone Medallions', icon: Star, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Personal Birthstone Pendants', previewImage: mountPendantSolitaireImg },
        ],
      },
      {
        heading: 'PRECIOUS CHAINS',
        items: [
          { label: '18K Yellow Gold Chains', icon: Link2, onClick: () => onFilterJewelry('Necklaces'), previewTitle: '18K Yellow Gold Cable Chains', previewImage: catNecklaceImg },
          { label: '18K White Gold Chains', icon: Link2, onClick: () => onFilterJewelry('Necklaces'), previewTitle: '18K White Gold Chains', previewImage: mountPendantSolitaireImg },
          { label: 'Platinum 950 Chains', icon: Link2, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Platinum 950 Heirloom Chains', previewImage: mountPendantHaloImg },
        ],
      },
      {
        heading: 'CUSTOMIZE',
        items: [
          { label: 'Design Your Own Pendant', icon: SlidersHorizontal, onClick: () => onNavigate('bespoke'), previewTitle: 'Bespoke Pendant Atelier', previewImage: ATELIER_IMAGE },
        ],
      },
    ],
    bracelets: [
      {
        heading: 'BRACELET STYLES',
        items: [
          { label: 'Ombré Sapphire Tennis', icon: Link2, onClick: () => onFilterJewelry('Bracelets'), previewTitle: 'Solitaire & Sapphire Tennis Bracelet', previewImage: mountBraceletSolitaireImg },
          { label: 'Diamond Tennis Bracelets', icon: Sparkles, onClick: () => onFilterJewelry('Bracelets'), previewTitle: 'Classic Diamond Tennis Bracelet', previewImage: catBraceletImg },
          { label: 'Stacking Gemstone Bangles', icon: Layers, onClick: () => onFilterJewelry('Bracelets'), previewTitle: 'Stacking Gemstone & Gold Bands', previewImage: BRIDAL_GEMSTONE_BANDS_IMAGE },
        ],
      },
      {
        heading: 'METALS',
        items: [
          { label: '18K White Gold', icon: Circle, onClick: () => onFilterJewelry('Bracelets'), previewTitle: '18K White Gold Bracelets', previewImage: mountBraceletSolitaireImg },
          { label: '18K Yellow Gold', icon: Circle, goldIcon: true, onClick: () => onFilterJewelry('Bracelets'), previewTitle: '18K Yellow Gold Tennis Bracelets', previewImage: catBraceletImg },
          { label: 'Platinum 950', icon: Circle, onClick: () => onFilterJewelry('Bracelets'), previewTitle: 'Platinum 950 Pavé Bracelets', previewImage: apptSalonDisplayImg },
        ],
      },
      {
        heading: 'BESPOKE SIZING',
        items: [
          { label: 'Custom Wrist Sizing', icon: Ruler, onClick: () => onNavigate('bespoke'), previewTitle: 'Tailored Wrist Fit Consultation', previewImage: DIFF_CRAFTSMANSHIP_IMAGE },
        ],
      },
    ],
    lab: [
      {
        heading: 'LAB DIAMOND COLLECTIONS',
        items: [
          { label: 'Lab Diamond Engagement', icon: FlaskConical, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Lab Diamond Engagement Rings', previewImage: BRIDAL_EMERALD_HALO_IMAGE },
          { label: 'Lab Eternity Bands', icon: FlaskConical, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Lab Diamond Eternity Bands', previewImage: BRIDAL_WEDDING_BANDS_IMAGE },
          { label: 'Lab Stud Earrings', icon: FlaskConical, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Lab Diamond Earrings', previewImage: catEarringsImg },
          { label: 'Lab Solitaire Pendants', icon: FlaskConical, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Lab Diamond Solitaire Pendants', previewImage: catNecklaceImg },
        ],
      },
      {
        heading: 'LAB COLORED STONES',
        items: [
          { label: 'Lab Royal Sapphires', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'Royal Blue Sapphires', previewImage: FILM_SAPPHIRE_IMAGE },
          { label: 'Lab Emeralds', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'Vivid Emeralds', previewImage: FILM_EMERALD_IMAGE },
          { label: 'Lab Rubies', icon: Gem, onClick: () => onFilterGemstone('Ruby'), previewTitle: 'Pigeon-Blood Rubies', previewImage: FILM_RUBY_IMAGE },
        ],
      },
      {
        heading: 'CUSTOM BUILD',
        items: [
          { label: 'Build a Lab Ring', icon: SlidersHorizontal, onClick: () => onNavigate('builder'), previewTitle: '3-Step Lab Ring Configurator', previewImage: RING_CUT_EMERALD },
        ],
      },
    ],
    birthstone: [
      {
        heading: 'SIGNATURE BIRTHSTONES',
        items: [
          { label: 'April · Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond'), previewTitle: 'April · Natural GIA Diamond', previewImage: RING_CUT_ROUND },
          { label: 'May · Colombian Emerald', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'May · Muzo Colombian Emerald', previewImage: BRIDAL_EMERALD_RING_IMAGE },
          { label: 'June · Color-Change Alexandrite', icon: Gem, onClick: () => onFilterGemstone('Alexandrite'), previewTitle: 'June · Color-Change Alexandrite', previewImage: GEM_PNG_PARAIBA },
          { label: 'July · Burmese Ruby', icon: Gem, onClick: () => onFilterGemstone('Ruby'), previewTitle: 'July · Burmese Pigeon-Blood Ruby', previewImage: BRIDAL_RUBY_RING_IMAGE },
          { label: 'September · Ceylon Sapphire', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'September · Ceylon Royal Sapphire', previewImage: heirloomSapphireImg },
          { label: 'December · Merelani Tanzanite', icon: Gem, onClick: () => onFilterGemstone('Tanzanite'), previewTitle: 'December · Merelani Tanzanite', previewImage: JEWEL_TANZANITE_RING },
        ],
      },
      {
        heading: 'BIRTHSTONE FORMATS',
        items: [
          { label: 'Birthstone Rings', icon: Circle, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Heirloom Birthstone Rings', previewImage: JEWEL_PERIDOT_RING },
          { label: 'Birthstone Necklaces', icon: Award, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Birthstone Pendant Necklaces', previewImage: JEWEL_EMERALD_PENDANT },
          { label: 'Birthstone Studs', icon: Sparkles, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Birthstone Stud Earrings', previewImage: JEWEL_RUBY_STUDS },
        ],
      },
      {
        heading: 'PERSONALIZE',
        items: [
          { label: 'Add Inside Engraving', icon: Star, onClick: () => onNavigate('builder'), previewTitle: 'Complimentary Inside Engraving', previewImage: DIFF_CRAFTSMANSHIP_IMAGE },
        ],
      },
    ],
    gemstone: [
      {
        heading: 'BY PRECIOUS STONE',
        items: [
          { label: 'Blue Sapphire Jewelry', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'Ceylon Blue Sapphire Jewelry', previewImage: heirloomSapphireImg },
          { label: 'Colombian Emerald Jewelry', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'Colombian Emerald High Jewelry', previewImage: heirloomEmeraldImg },
          { label: 'Burmese Ruby Jewelry', icon: Gem, onClick: () => onFilterGemstone('Ruby'), previewTitle: 'Burmese Ruby High Jewelry', previewImage: heirloomRubyImg },
          { label: 'Padparadscha Creations', icon: Gem, goldIcon: true, onClick: () => onFilterGemstone('Padparadscha'), previewTitle: 'Rare Lotus Padparadscha', previewImage: IMG_PADPARADSCHA },
        ],
      },
      {
        heading: 'HIGH JEWELRY',
        items: [
          { label: 'Lumen Collection', icon: Sun, onClick: () => onFilterJewelry('All'), previewTitle: 'The Lumen High Jewelry Suite', previewImage: apptSalonDisplayImg },
          { label: 'Ready-to-Ship Vault', icon: ShieldCheck, onClick: () => onFilterJewelry('All'), previewTitle: 'Ready-to-Ship Certified Creations', previewImage: JEWEL_PARAIBA_RING },
        ],
      },
      {
        heading: 'CERTIFICATION',
        items: [
          { label: 'GIA & Gübelin Dossiers', icon: Award, onClick: () => onFilterGemstone('All'), previewTitle: 'Independent Lab Origin Dossiers', previewImage: DIFF_THREE_STAR_IMAGE },
        ],
      },
    ],
    custom: [
      {
        heading: 'BESPOKE ATELIER',
        items: [
          { label: '3-Step Ring Builder', icon: SlidersHorizontal, onClick: () => onNavigate('builder'), previewTitle: 'Interactive 3-Step Ring Builder', previewImage: mountRingThreestoneImg },
          { label: 'Private Gemologist Viewing', icon: Calendar, onClick: () => onNavigate('bespoke'), previewTitle: 'One-to-One Video Consultation', previewImage: apptVirtualCallImg },
          { label: 'Mine-to-Finger Sourcing', icon: Compass, onClick: () => onNavigate('bespoke'), previewTitle: 'Direct Mine Gemstone Sourcing', previewImage: FILM_EMERALD_IMAGE },
        ],
      },
      {
        heading: 'HEIRLOOM REDESIGN',
        items: [
          { label: 'Reset a Family Stone', icon: Crown, onClick: () => onNavigate('bespoke'), previewTitle: 'Bespoke Heirloom Resetting', previewImage: ATELIER_IMAGE },
          { label: 'Custom CAD Blueprint', icon: Ruler, onClick: () => onNavigate('bespoke'), previewTitle: 'Millimeter-Exact CAD Sketches', previewImage: DIFF_BESPOKE_COMMISSION_IMAGE },
        ],
      },
      {
        heading: 'YOUR VAULT',
        items: [
          { label: 'Open Saved Ring Designs', icon: Heart, onClick: () => onNavigate('account'), previewTitle: 'Your Saved Ring Blueprints', previewImage: DIFF_CRAFTSMANSHIP_IMAGE },
        ],
      },
    ],
  };

  const activeMeta = sidebarTabs.find((t) => t.key === activeTab) ?? sidebarTabs[0];
  const currentColumns = columnsByTab[activeTab];
  const previewTitle = hoveredPreview?.title ?? activeMeta.defaultTitle;
  const previewImage = hoveredPreview?.image ?? activeMeta.defaultImage;

  const jewelryPreviewPool = useMemo(() => {
    const urls = new Set<string>(sidebarTabs.map((t) => t.defaultImage));
    for (const cols of Object.values(columnsByTab)) {
      for (const col of cols) {
        for (const item of col.items) {
          if (item.previewImage) urls.add(item.previewImage);
        }
      }
    }
    return Array.from(urls);
  }, []);

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-7 grid grid-cols-12 gap-7">
      {/* Left Interactive Category Rail */}
      <div className="col-span-3 border-r border-[#DEDCE2] pr-5 flex flex-col justify-between">
        <ul className="space-y-1">
          {sidebarTabs.map((tab) => (
            <li key={tab.key}>
              <button
                type="button"
                onPointerEnter={() => {
                  setActiveTab(tab.key);
                  setHoveredPreview(null);
                }}
                onClick={() => {
                  setActiveTab(tab.key);
                  setHoveredPreview(null);
                }}
                className={`w-full text-left px-3.5 py-2.5 text-[13px] cursor-pointer ${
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
                      onPointerEnter={() => {
                        setHoveredPreview({
                          title: item.previewTitle ?? item.label,
                          image: item.previewImage ?? activeMeta.defaultImage,
                        });
                      }}
                      onClick={item.onClick}
                      className="group inline-flex items-start gap-2 text-[13px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer leading-snug"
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

      {/* Right Instant Zero-Latency Hover Preview Card */}
      <div className="col-span-3 pl-2">
        <button
          type="button"
          onClick={() => onFilterJewelry('All')}
          className="group block w-full text-left cursor-pointer"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
            <InstantPreviewStage
              images={jewelryPreviewPool}
              activeSrc={previewImage}
              alt={previewTitle}
              imgClassName="w-full h-full object-cover object-center"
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
 * 3. GIFTS MEGA-MENU (Interactive Left Rail + 2 Icon Columns + Per-Item Previews)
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
  const [hoveredGift, setHoveredGift] = useState<{
    title: string;
    subtitle: string;
    image: string;
    onClick: () => void;
  } | null>(null);

  const sidebarTabs: { key: GiftsTabKey; label: string; guideTitle: string; guideSub: string; guideImage: string }[] = [
    {
      key: 'top',
      label: 'Top Gifts',
      guideTitle: 'The Luxury Gift Showcase',
      guideSub: 'Curated fine jewelry gifts — Shop Now',
      guideImage: apptSalonDisplayImg,
    },
    {
      key: 'recipient',
      label: 'Gifts by Recipient',
      guideTitle: 'Heirlooms for Every Collector',
      guideSub: 'Thoughtful colored stones & gold bands',
      guideImage: heirloomEmeraldImg,
    },
    {
      key: 'occasion',
      label: 'Gifts by Occasion',
      guideTitle: 'Celebrate Milestones Forever',
      guideSub: 'Anniversary, proposal & wedding day suites',
      guideImage: DIFF_ENGAGEMENT_COUPLE_IMAGE,
    },
    {
      key: 'meaning',
      label: 'Gifts with Meaning',
      guideTitle: 'Symbolism in Every Facet',
      guideSub: 'Engraved keepsakes & three-stone suites',
      guideImage: mountRingThreestoneImg,
    },
    {
      key: 'birthstones',
      label: 'Birthstones by Month',
      guideTitle: 'Natural Monthly Birthstones',
      guideSub: 'Certified earth-mined stones by month',
      guideImage: JEWEL_EMERALD_PENDANT,
    },
    {
      key: 'more',
      label: 'More Gift Ideas',
      guideTitle: 'Ready-to-Ship Vault Editions',
      guideSub: 'Complimentary insured priority delivery',
      guideImage: catBraceletImg,
    },
    {
      key: 'guides',
      label: 'Gift Guides',
      guideTitle: 'Gemologist Concierge Advice',
      guideSub: 'Book a private gifting consultation',
      guideImage: DIFF_BRIDAL_GUIDES_IMAGE,
    },
  ];

  const columnsByTab: Record<GiftsTabKey, { heading: string; items: MenuLinkItem[] }[]> = {
    top: [
      {
        heading: 'TOP GIFTS',
        items: [
          { label: 'Gifts Under $250', icon: Tag, onClick: () => onFilterJewelry('All'), previewTitle: 'Everyday Gemstone Keepsakes', previewSubtitle: 'Refined fine jewelry accents ready to gift', previewImage: JEWEL_PERIDOT_RING },
          { label: 'Gifts Under $500', icon: Tag, onClick: () => onFilterJewelry('All'), previewTitle: 'Solitaire Gold Pendants', previewSubtitle: 'Delicate 18K gold pendants for daily radiance', previewImage: catNecklaceImg },
          { label: 'Best Selling Gifts', icon: Sparkles, onClick: () => onFilterJewelry('All'), previewTitle: 'Most-Loved Atelier Icons', previewSubtitle: 'Signature solitaire rings & diamond favorites', previewImage: BRIDAL_SOLITAIRE_IMAGE },
          { label: 'Stacking Rings', icon: Layers, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Gemstone & Gold Stacking Rings', previewSubtitle: 'Mix emerald, ruby, and pavé eternity bands', previewImage: BRIDAL_GEMSTONE_BANDS_IMAGE },
        ],
      },
      {
        heading: 'FEATURED STYLES',
        items: [
          { label: 'Tennis Bracelets', icon: Link2, onClick: () => onFilterJewelry('Bracelets'), previewTitle: 'Diamond Tennis Bracelets', previewSubtitle: 'Fluid hand-set brilliance in 18K gold & platinum', previewImage: catBraceletImg },
          { label: 'Charms', icon: CircleDot, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Solitaire Pendant Charms', previewSubtitle: 'Minimalist bezel & prong gemstone pendants', previewImage: mountPendantSolitaireImg },
          { label: 'Jewelry Sets', icon: Shapes, onClick: () => onFilterJewelry('All'), previewTitle: 'Curated Matching Suites', previewSubtitle: 'Coordinated emerald, sapphire & diamond sets', previewImage: apptSalonDisplayImg },
          { label: 'Watches', icon: Watch, onClick: () => onNavigate('bespoke'), previewTitle: 'Bracelet & Wrist Heirlooms', previewSubtitle: 'Bespoke diamond wristwear crafted to order', previewImage: mountBraceletSolitaireImg },
        ],
      },
    ],
    recipient: [
      {
        heading: 'BY RECIPIENT',
        items: [
          { label: 'Gifts for Her', icon: Heart, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Fine Emerald & Diamond Gifts for Her', previewSubtitle: 'Heirloom rings, pendants & luminous earrings', previewImage: heirloomEmeraldImg },
          { label: 'Gifts for Him', icon: User, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Architectural Bands for Him', previewSubtitle: 'Brushed platinum and 18K gold signet & wedding bands', previewImage: BRIDAL_WEDDING_BANDS_IMAGE },
          { label: 'Gifts for Mom', icon: Crown, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Burmese Ruby & Halo Gifts for Mom', previewSubtitle: 'Timeless studs & meaningful family birthstones', previewImage: heirloomRubyImg },
          { label: 'For Collectors', icon: Gem, onClick: () => onFilterGemstone('All'), previewTitle: 'Rare Investment Loose Gemstones', previewSubtitle: 'Unheated Ceylon sapphires & Muzo emeralds', previewImage: FILM_SAPPHIRE_IMAGE },
        ],
      },
      {
        heading: 'PRESENTATION',
        items: [
          { label: 'Suede Travel Vault Box', icon: Gift, onClick: () => onFilterJewelry('All'), previewTitle: 'Signature Salon Gift Presentation', previewSubtitle: 'Delivered in our embossed emerald vault box', previewImage: apptSalonDisplayImg },
          { label: 'Complimentary Engraving', icon: Star, onClick: () => onNavigate('builder'), previewTitle: 'Hand-Engraved Personal Messages', previewSubtitle: 'Complimentary inside-band engraving on every ring', previewImage: DIFF_CRAFTSMANSHIP_IMAGE },
        ],
      },
    ],
    occasion: [
      {
        heading: 'MILESTONES',
        items: [
          { label: 'Anniversary Bands', icon: Heart, onClick: () => onFilterJewelry('Wedding Bands'), previewTitle: 'Gemstone & Diamond Anniversary Bands', previewSubtitle: 'Celebrate every milestone year with eternity bands', previewImage: BRIDAL_GEMSTONE_BANDS_IMAGE },
          { label: 'Engagement & Proposals', icon: Gem, onClick: () => onNavigate('builder'), previewTitle: 'Engagement & Proposal Rings', previewSubtitle: 'Bespoke solitaires & certified colored stone rings', previewImage: DIFF_ENGAGEMENT_COUPLE_IMAGE },
          { label: 'Wedding Day Jewels', icon: Sparkles, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Wedding Day Bands & Bridal Suites', previewSubtitle: 'Matched bridal rings, drops & diamond bracelets', previewImage: BRIDAL_WEDDING_BANDS_IMAGE },
          { label: 'Birthdays & Graduations', icon: Gift, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Birthday & Milestone Necklaces', previewSubtitle: 'Timeless solitaire pendants & personal birthstones', previewImage: catNecklaceImg },
        ],
      },
      {
        heading: 'EXPRESS SHIPPING',
        items: [
          { label: 'Ready-to-Ship Gifts', icon: ShieldCheck, onClick: () => onFilterJewelry('All'), previewTitle: 'Ready-to-Ship Vault Bracelets & Studs', previewSubtitle: 'Insured armored dispatch within 48 hours', previewImage: catBraceletImg },
          { label: 'Private Gift Concierge', icon: Headphones, onClick: () => onNavigate('bespoke'), previewTitle: 'One-to-One Gift Concierge', previewSubtitle: 'Live video styling with our graduate gemologists', previewImage: apptVirtualCallImg },
        ],
      },
    ],
    meaning: [
      {
        heading: 'SYMBOLIC DESIGNS',
        items: [
          { label: 'Three-Stone Past Present Future', icon: Layers, onClick: () => onNavigate('builder'), previewTitle: 'Three-Stone Trilogy Rings', previewSubtitle: 'Symbolizing your past, present, and eternity', previewImage: mountRingThreestoneImg },
          { label: 'Royal Halo Keepsakes', icon: Sun, onClick: () => onFilterJewelry('Engagement Rings'), previewTitle: 'Royal Scalloped Halo Rings', previewSubtitle: 'A luminous halo framing your center gemstone', previewImage: mountRingHaloImg },
          { label: 'Personalized Inside Engraving', icon: Star, onClick: () => onNavigate('builder'), previewTitle: 'Custom Engraved Inscriptions', previewSubtitle: 'Add dates, initials, or a secret dedication', previewImage: DIFF_CRAFTSMANSHIP_IMAGE },
        ],
      },
      {
        heading: 'RARE PROVENANCE',
        items: [
          { label: 'Unheated Heirloom Sapphires', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'Unheated Ceylon Blue Sapphires', previewSubtitle: 'Symbol of wisdom, loyalty, and enduring grace', previewImage: heirloomSapphireImg },
          { label: 'Colombian Muzo Emeralds', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'Muzo Colombian Emeralds', previewSubtitle: 'Timeless emblem of renewal and vivid life', previewImage: BRIDAL_EMERALD_RING_IMAGE },
        ],
      },
    ],
    birthstones: [
      {
        heading: 'JAN — JUN',
        items: [
          { label: 'April · Natural Diamond', icon: Gem, onClick: () => onFilterGemstone('Diamond'), previewTitle: 'April · Natural GIA Diamond', previewSubtitle: 'Unmatched fire, clarity, and eternal brilliance', previewImage: RING_CUT_ROUND },
          { label: 'May · Colombian Emerald', icon: Gem, onClick: () => onFilterGemstone('Emerald'), previewTitle: 'May · Colombian Emerald', previewSubtitle: 'Lush garden green emerald jewelry & loose stones', previewImage: JEWEL_EMERALD_PENDANT },
          { label: 'June · Color-Change Alexandrite', icon: Gem, onClick: () => onFilterGemstone('Alexandrite'), previewTitle: 'June · Brazilian Alexandrite', previewSubtitle: 'Rare daylight-teal to candlelight-violet shift', previewImage: GEM_PNG_PARAIBA },
        ],
      },
      {
        heading: 'JUL — DEC',
        items: [
          { label: 'July · Burmese Ruby', icon: Gem, onClick: () => onFilterGemstone('Ruby'), previewTitle: 'July · Pigeon-Blood Ruby', previewSubtitle: 'Vivid natural Mogok crimson studs & rings', previewImage: JEWEL_RUBY_STUDS },
          { label: 'September · Ceylon Sapphire', icon: Gem, onClick: () => onFilterGemstone('Blue Sapphire'), previewTitle: 'September · Ceylon Sapphire', previewSubtitle: 'Velvet royal blue certified sapphire creations', previewImage: FILM_SAPPHIRE_IMAGE },
          { label: 'December · Merelani Tanzanite', icon: Gem, onClick: () => onFilterGemstone('Tanzanite'), previewTitle: 'December · Merelani Tanzanite', previewSubtitle: 'Single-origin violet-blue collector rings', previewImage: JEWEL_TANZANITE_RING },
        ],
      },
    ],
    more: [
      {
        heading: 'CURATED IDEAS',
        items: [
          { label: 'Loose Investment Stones', icon: Gem, onClick: () => onFilterGemstone('All'), previewTitle: 'Certified Loose Collector Stones', previewSubtitle: 'GIA, AGL & Gübelin authenticated provenance', previewImage: FILM_EMERALD_IMAGE },
          { label: 'Fine Gold Chains & Pendants', icon: Award, onClick: () => onFilterJewelry('Necklaces'), previewTitle: 'Fine 18K Gold Pendant Necklaces', previewSubtitle: 'Effortless layering pieces & diamond solitaires', previewImage: mountPendantHaloImg },
          { label: 'Everyday Diamond Studs', icon: Sparkles, onClick: () => onFilterJewelry('Earrings'), previewTitle: 'Everyday Diamond Earrings', previewSubtitle: 'Hand-matched brilliance for every occasion', previewImage: catEarringsImg },
        ],
      },
      {
        heading: 'BESPOKE',
        items: [
          { label: 'Commission a Custom Gift', icon: Calendar, onClick: () => onNavigate('bespoke'), previewTitle: 'Bespoke Gift Commissions', previewSubtitle: 'Sketch a one-of-a-kind gift with our atelier', previewImage: DIFF_BESPOKE_COMMISSION_IMAGE },
        ],
      },
    ],
    guides: [
      {
        heading: 'EDITORIAL GUIDES',
        items: [
          { label: 'Gemstone Buying Guide', icon: Palette, onClick: onOpenJournal, previewTitle: 'Gemstone Provenance & Color Guide', previewSubtitle: 'Learn origin, saturation, and clarity essentials', previewImage: DIFF_DIAMOND_GUIDES_IMAGE },
          { label: 'Ring Size & Fit Guide', icon: Ruler, onClick: onOpenJournal, previewTitle: 'Bridal & Ring Sizing Guide', previewSubtitle: 'Find the exact millimeter comfort fit at home', previewImage: DIFF_BRIDAL_GUIDES_IMAGE },
          { label: 'Understanding GIA & AGL', icon: ShieldCheck, onClick: onOpenJournal, previewTitle: 'Independent Lab Certification', previewSubtitle: 'Why every Gemstone piece carries a lab dossier', previewImage: DIFF_THREE_STAR_IMAGE },
        ],
      },
      {
        heading: 'EXPERT HELP',
        items: [
          { label: 'Speak with a Gemologist', icon: Headphones, onClick: () => onNavigate('bespoke'), previewTitle: 'Live Video Gemologist Session', previewSubtitle: 'Personal guidance for unforgettable gifting', previewImage: apptVirtualCallImg },
        ],
      },
    ],
  };

  const activeMeta = sidebarTabs.find((t) => t.key === activeTab) ?? sidebarTabs[0];
  const currentColumns = columnsByTab[activeTab];

  const giftPreviewPool = useMemo(() => {
    const urls = new Set<string>(sidebarTabs.map((t) => t.guideImage));
    for (const cols of Object.values(columnsByTab)) {
      for (const col of cols) {
        for (const item of col.items) {
          if (item.previewImage) urls.add(item.previewImage);
        }
      }
    }
    return Array.from(urls);
  }, []);

  const displayTitle = hoveredGift?.title ?? activeMeta.guideTitle;
  const displaySub = hoveredGift?.subtitle ?? activeMeta.guideSub;
  const displayImage = hoveredGift?.image ?? activeMeta.guideImage;
  const displayAction = hoveredGift?.onClick ?? (() => onFilterJewelry('All'));

  return (
    <div
      className="max-w-[1280px] mx-auto px-8 py-7 grid grid-cols-12 gap-8"
      onMouseLeave={() => setHoveredGift(null)}
    >
      {/* Left Interactive Category Rail */}
      <div className="col-span-3 border-r border-[#DEDCE2] pr-5 flex flex-col justify-between">
        <ul className="space-y-1">
          {sidebarTabs.map((tab) => (
            <li key={tab.key}>
              <button
                type="button"
                onPointerEnter={() => {
                  setActiveTab(tab.key);
                  setHoveredGift(null);
                }}
                onClick={() => {
                  setActiveTab(tab.key);
                  setHoveredGift(null);
                }}
                className={`w-full text-left px-3.5 py-2.5 text-[13px] cursor-pointer ${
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
                      onPointerEnter={() => {
                        setHoveredGift({
                          title: item.previewTitle ?? item.label,
                          subtitle: item.previewSubtitle ?? activeMeta.guideSub,
                          image: item.previewImage ?? activeMeta.guideImage,
                          onClick: item.onClick,
                        });
                      }}
                      onClick={item.onClick}
                      className="group inline-flex items-center gap-2.5 text-[13px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer"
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

      {/* Right Instant Zero-Latency Gift Guide Card */}
      <div className="col-span-3 pl-2">
        <button
          type="button"
          onClick={displayAction}
          className="group block w-full text-left cursor-pointer"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
            <InstantPreviewStage
              images={giftPreviewPool}
              activeSrc={displayImage}
              alt={displayTitle}
              imgClassName="w-full h-full object-cover object-center"
            />
          </div>
          <p className="font-serif text-lg font-medium text-[#00271E] mt-3 leading-snug">
            {displayTitle}
          </p>
          <p className="text-xs text-[#717975] mt-1">{displaySub}</p>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. GEMSTONES MEGA-MENU (4 Icon Columns + Exact Per-Item Live Hover Showcase)
 * ============================================================================ */
function ShapeCutIcon({ shape }: { shape: string }) {
  const cls = 'w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E]';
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
    { label: 'Paraiba', subtitle: 'Rare neon-lagoon tourmaline & collector beryl', image: JEWEL_PARAIBA_RING, onClick: () => onFilterGemstone('Paraiba Tourmaline') },
    { label: 'Chrysoberyl', subtitle: 'Color-change Brazilian Alexandrite & chrysoberyl', image: IMG_EMERALD, onClick: () => onFilterGemstone('Alexandrite') },
    { label: 'Rubellite', subtitle: 'Vivid crimson & raspberry collector stones', image: IMG_RUBY, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Aquamarine', subtitle: 'Crystalline sea-blue beryl & Santa Maria cuts', image: GEM_PNG_AQUAMARINE, onClick: () => onFilterGemstone('Aquamarine') },
    { label: 'Kunzite', subtitle: 'Pastel lotus & rose-hued collector gemstones', image: GEM_PNG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { label: 'Morganite', subtitle: 'Warm peach-pink lotus Padparadscha & morganite', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { label: 'Tourmaline', subtitle: 'Fine natural lagoon-blue & green tourmaline', image: GEM_PNG_PARAIBA, onClick: () => onFilterGemstone('Paraiba Tourmaline') },
    { label: 'Spinel', subtitle: 'Unheated fiery red & cobalt gemstones', image: BRIDAL_RUBY_RING_IMAGE, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Tanzanite', subtitle: 'Merelani Block D violet-blue trichroic tanzanite', image: JEWEL_TANZANITE_RING, onClick: () => onFilterGemstone('Tanzanite') },
    { label: 'Garnet', subtitle: 'Deep crimson & vivid green collector varieties', image: GEM_PNG_RUBY, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Topaz', subtitle: 'Luminous golden & sky-blue fine gemstones', image: JEWEL_PERIDOT_RING, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Imperial Topaz', subtitle: 'Sunlit canary & champagne golden sapphires', image: GEM_PNG_PERIDOT, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Opal', subtitle: 'Rare play-of-color & collector-grade vault stones', image: apptSalonDisplayImg, onClick: () => onFilterGemstone('All') },
  ];

  const shapes: { label: string; filterShape: string; subtitle: string; image: string }[] = [
    { label: 'Round', filterShape: 'Round', subtitle: 'Precision round brilliant facets for peak fire', image: SHAPE_PNG_ROUND },
    { label: 'Oval', filterShape: 'Oval', subtitle: 'Graceful elongated ovals in sapphire & emerald', image: SHAPE_PNG_OVAL },
    { label: 'Emerald Cut', filterShape: 'Emerald Cut', subtitle: 'Architectural step-cut halls of mirrors', image: SHAPE_PNG_EMERALD },
    { label: 'Pear', filterShape: 'Pear', subtitle: 'Teardrop Chivor emeralds & bespoke pendant cuts', image: SHAPE_PNG_PEAR },
    { label: 'Heart', filterShape: 'Heart', subtitle: 'Romantic collector silhouettes & custom cuts', image: RING_CUT_CUSHION },
    { label: 'Cushion', filterShape: 'Cushion', subtitle: 'Antique-proportioned Burmese rubies & sapphires', image: SHAPE_PNG_CUSHION },
    { label: 'Triangular', filterShape: 'Radiant', subtitle: 'Crisp geometric trillion & radiant facets', image: SHAPE_PNG_RADIANT },
    { label: 'Marquise', filterShape: 'Marquise', subtitle: 'Regal elongated silhouettes for solitaire rings', image: SHAPE_PNG_MARQUISE },
    { label: 'Asscher', filterShape: 'Asscher', subtitle: 'Square step-cut symmetry with deep brilliance', image: SHAPE_PNG_ASSCHER },
  ];

  const colors: {
    label: string;
    swatchClass: string;
    subtitle: string;
    image: string;
    onClick: () => void;
  }[] = [
    { label: 'White', swatchClass: 'text-[#9CA3AF]', subtitle: 'D-colorless GIA natural diamonds', image: BRIDAL_SOLITAIRE_IMAGE, onClick: () => onFilterGemstone('Diamond') },
    { label: 'Red', swatchClass: 'text-[#B50F2B]', subtitle: 'Pigeon-blood Burmese & Mozambique rubies', image: FILM_RUBY_IMAGE, onClick: () => onFilterGemstone('Ruby') },
    { label: 'Blue', swatchClass: 'text-[#1740A8]', subtitle: 'Royal & cornflower Ceylon blue sapphires', image: IMG_SAPPHIRE, onClick: () => onFilterGemstone('Blue Sapphire') },
    { label: 'Green', swatchClass: 'text-[#0E7B48]', subtitle: 'Vivid Muzo & Chivor Colombian emeralds', image: BRIDAL_EMERALD_RING_IMAGE, onClick: () => onFilterGemstone('Emerald') },
    { label: 'Yellow', swatchClass: 'text-[#D9A01E]', subtitle: 'Unheated canary Ceylon yellow sapphires', image: GEM_PNG_PERIDOT, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Purple', swatchClass: 'text-[#5B3FA8]', subtitle: 'Merelani violet-blue tanzanite & alexandrite', image: GEM_PNG_TANZANITE, onClick: () => onFilterGemstone('Tanzanite') },
    { label: 'Orange', swatchClass: 'text-[#D96B43]', subtitle: 'Sunset pinkish-orange lotus Padparadscha', image: IMG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
    { label: 'Champagne', swatchClass: 'text-[#9B7846]', subtitle: 'Warm golden & champagne certified stones', image: catDiamondRingImg, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { label: 'Bi-Color', swatchClass: 'text-[#1E6B64]', subtitle: 'Natural color-change Brazilian Alexandrite', image: GEM_PNG_PARAIBA, onClick: () => onFilterGemstone('Alexandrite') },
    { label: 'Light Blue', swatchClass: 'text-[#5B88F2]', subtitle: 'Luminous sea-blue aquamarine & pastel sapphire', image: GEM_PNG_AQUAMARINE, onClick: () => onFilterGemstone('Aquamarine') },
    { label: 'Multi-Colored', swatchClass: 'text-[#7C2C68]', subtitle: 'Pleochroic & color-shifting collector rarities', image: BRIDAL_GEMSTONE_BANDS_IMAGE, onClick: () => onFilterGemstone('Alexandrite') },
    { label: 'Black', swatchClass: 'text-[#2F3033]', subtitle: 'Deep midnight & architectural heirloom stones', image: JEWEL_EMERALD_PENDANT, onClick: () => onFilterGemstone('All') },
    { label: 'Brown', swatchClass: 'text-[#765A2B]', subtitle: 'Warm cognac & antique earth-toned gemstones', image: ATELIER_IMAGE, onClick: () => onFilterGemstone('All') },
    { label: 'Peach', swatchClass: 'text-[#E57A63]', subtitle: 'Delicate unheated Ceylon Padparadscha sapphires', image: GEM_PNG_PADPARADSCHA, onClick: () => onFilterGemstone('Padparadscha') },
  ];

  const birthstones: {
    month: string;
    stoneLabel: string;
    image: string;
    onClick: () => void;
  }[] = [
    { month: 'January', stoneLabel: 'January · Deep Crimson Garnet & Ruby', image: IMG_RUBY, onClick: () => onFilterGemstone('Ruby') },
    { month: 'February', stoneLabel: 'February · Royal Violet Tanzanite', image: GEM_PNG_TANZANITE, onClick: () => onFilterGemstone('Tanzanite') },
    { month: 'March', stoneLabel: 'March · Sea-Blue Aquamarine', image: GEM_PNG_AQUAMARINE, onClick: () => onFilterGemstone('Aquamarine') },
    { month: 'April', stoneLabel: 'April · Natural GIA Certified Diamond', image: RING_CUT_ROUND, onClick: () => onFilterGemstone('Diamond') },
    { month: 'May', stoneLabel: 'May · Muzo Colombian Emerald', image: heirloomEmeraldImg, onClick: () => onFilterGemstone('Emerald') },
    { month: 'June', stoneLabel: 'June · Color-Change Alexandrite', image: GEM_PNG_PARAIBA, onClick: () => onFilterGemstone('Alexandrite') },
    { month: 'July', stoneLabel: 'July · Pigeon Blood Burmese Ruby', image: heirloomRubyImg, onClick: () => onFilterGemstone('Ruby') },
    { month: 'August', stoneLabel: 'August · Vivid Meadow Peridot', image: JEWEL_PERIDOT_RING, onClick: () => onFilterGemstone('Peridot') },
    { month: 'September', stoneLabel: 'September · Unheated Ceylon Sapphire', image: heirloomSapphireImg, onClick: () => onFilterGemstone('Blue Sapphire') },
    { month: 'October', stoneLabel: 'October · Lotus Padparadscha & Tourmaline', image: JEWEL_PARAIBA_RING, onClick: () => onFilterGemstone('Padparadscha') },
    { month: 'November', stoneLabel: 'November · Canary Yellow Sapphire', image: catNecklaceImg, onClick: () => onFilterGemstone('Yellow Sapphire') },
    { month: 'December', stoneLabel: 'December · Merelani Violet-Blue Tanzanite', image: JEWEL_TANZANITE_RING, onClick: () => onFilterGemstone('Tanzanite') },
  ];

  const gemstonePreviewPool = useMemo(
    () =>
      Array.from(
        new Set([
          defaultPreview.image,
          ...gemstoneTypes.map((g) => g.image),
          ...shapes.map((s) => s.image),
          ...colors.map((c) => c.image),
          ...birthstones.map((b) => b.image),
        ]),
      ),
    [],
  );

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
                  onPointerEnter={() =>
                    setPreview({
                      title: item.label,
                      subtitle: item.subtitle,
                      image: item.image,
                      onAction: item.onClick,
                    })
                  }
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer leading-snug"
                >
                  <Gem
                    className="w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E]"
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
                  onPointerEnter={() =>
                    setPreview({
                      title: `${item.label} Cut Gemstones`,
                      subtitle: item.subtitle,
                      image: item.image,
                      onAction: () => onFilterGemstone('All', item.filterShape),
                    })
                  }
                  onClick={() => onFilterGemstone('All', item.filterShape)}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer leading-snug"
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
                  onPointerEnter={() =>
                    setPreview({
                      title: `${item.label} Gemstones`,
                      subtitle: item.subtitle,
                      image: item.image,
                      onAction: item.onClick,
                    })
                  }
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer leading-snug"
                >
                  <Palette
                    className={`w-3.5 h-3.5 shrink-0 ${item.swatchClass}`}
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
                  onPointerEnter={() =>
                    setPreview({
                      title: item.stoneLabel,
                      subtitle: 'Certified earth-mined birthstones · Click to explore',
                      image: item.image,
                      onAction: item.onClick,
                    })
                  }
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-2 text-[12.5px] text-[#2F3033] hover:text-[#00271E] text-left cursor-pointer leading-snug"
                >
                  <Calendar
                    className="w-3.5 h-3.5 shrink-0 text-[#717975] group-hover:text-[#00271E]"
                    strokeWidth={1.6}
                  />
                  <span>{item.month}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Half: Full-Bleed Instant Zero-Latency Live Preview Showcase */}
      <div className="col-span-5 xl:col-span-6 relative overflow-hidden bg-[#040A08] min-h-[430px]">
        <button
          type="button"
          onClick={preview.onAction}
          className="group relative block w-full h-full text-left cursor-pointer"
        >
          <InstantPreviewStage
            images={gemstonePreviewPool}
            activeSrc={preview.image}
            alt={preview.title}
            darkBackdrop
            imgClassName="w-full h-full object-cover object-center contrast-[1.03] saturate-[1.05]"
          />
          <div className="absolute inset-x-0 bottom-0 z-[3] h-36 bg-gradient-to-t from-[#040A08]/85 via-[#040A08]/40 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 z-[4] p-7 text-white pointer-events-none">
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
 * 5. ENGAGEMENT & BRIDAL MEGA-MENU (4-Tab Distinct Photo Card Gallery)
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
          image: catDiamondRingImg,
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
          image: JEWEL_PARAIBA_RING,
          onClick: () => onFilterGemstone('Aquamarine'),
        },
        {
          label: 'Imperial Topaz Ring',
          image: JEWEL_PERIDOT_RING,
          onClick: () => onFilterGemstone('Yellow Sapphire'),
        },
        {
          label: 'Tanzanite Rings',
          image: JEWEL_TANZANITE_RING,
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
          image: mountRingSolitaireImg,
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
        {
          label: 'Couples Wedding Bands',
          image: DIFF_ENGAGEMENT_COUPLE_IMAGE,
          imageClass: 'object-top',
          onClick: () => onFilterJewelry('Wedding Bands'),
        },
        {
          label: 'Eternity Rings',
          image: mountRingThreestoneImg,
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
              onPointerEnter={() => setActiveTab(tab.key)}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-[13px] tracking-[0.02em] cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] ${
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

      {/* Pre-Mounted Square Image Gallery Cards for Instant 0ms Tab Switching */}
      <div>
        {tabs.map((tab) => {
          const isCurrent = tab.key === activeTab;
          return (
            <div
              key={tab.key}
              aria-hidden={!isCurrent}
              className={isCurrent ? `grid ${tab.gridClass}` : 'hidden'}
            >
              {tab.cards.map((card) => (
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
                      loading="eager"
                      decoding="sync"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        card.imageClass ?? 'object-center'
                      } transition-transform duration-200 group-hover:scale-[1.04]`}
                    />
                  </div>
                  <span className="mt-3 text-[13px] font-medium text-[#2F3033] group-hover:text-[#00271E] leading-snug">
                    {card.label}
                  </span>
                </button>
              ))}
            </div>
          );
        })}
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
