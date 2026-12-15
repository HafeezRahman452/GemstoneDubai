import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore, type CurrencyCode } from '../context/StoreContext';
import type { GemstoneType, JewelryCategory } from '../data/catalog';
import {
  DiamondsMegaMenu,
  EngagementBridalMegaMenu,
  GemstonesMegaMenu,
  GiftsMegaMenu,
  JewelryMegaMenu,
  type MegaMenuActions,
} from './MegaMenus';

export type ActivePage = 'home' | 'gemstones' | 'builder' | 'jewelry' | 'bespoke' | 'account' | 'journal';

interface NavbarProps {
  activePage: ActivePage;
  activeGemType?: GemstoneType | 'All';
  onNavigate: (page: ActivePage) => void;
  onFilterGemstone: (type: GemstoneType | 'All', shape?: string, search?: string) => void;
  onFilterJewelry: (category: JewelryCategory | 'All') => void;
}

type MegaMenuKey =
  | 'engagement'
  | 'gemstones'
  | 'jewelry'
  | 'diamonds'
  | 'bespoke'
  | 'gifts'
  | null;

const CURRENCIES: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'AED', 'PKR'];

export function BrandEmblem({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <polygon
        points="10,2 22,2 30,10 30,22 22,30 10,30 2,22 2,10"
        fill="#00271E"
        stroke="#00271E"
        strokeWidth="1.2"
      />
      <polygon
        points="11.5,5.5 20.5,5.5 26.5,11.5 26.5,20.5 20.5,26.5 11.5,26.5 5.5,20.5 5.5,11.5"
        fill="none"
        stroke="#9B7846"
        strokeWidth="1.2"
      />
      <rect
        x="11"
        y="9.5"
        width="10"
        height="13"
        rx="1.5"
        fill="#143D33"
        stroke="#A5CFC1"
        strokeWidth="1"
      />
    </svg>
  );
}

export function Navbar({
  activePage,
  activeGemType = 'All',
  onNavigate,
  onFilterGemstone,
  onFilterJewelry,
}: NavbarProps) {
  const { cart, wishlist, setCartOpen, currency, setCurrency } = useStore();
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleGemPick = (type: GemstoneType | 'All', shape?: string, queryText?: string) => {
    onFilterGemstone(type, shape, queryText);
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  const handleJewelryPick = (category: JewelryCategory | 'All') => {
    onFilterJewelry(category);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const handleNav = (page: ActivePage) => {
    onNavigate(page);
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGemPick('All', 'All', searchText.trim());
  };

  const categoryItems: { key: Exclude<MegaMenuKey, null>; label: string; isActive: boolean; onClick: () => void }[] = [
    {
      key: 'engagement',
      label: 'ENGAGEMENT & BRIDAL',
      isActive: activePage === 'builder',
      onClick: () => handleNav('builder'),
    },
    {
      key: 'gemstones',
      label: 'GEMSTONES',
      isActive: activePage === 'gemstones' && activeGemType !== 'Diamond',
      onClick: () => handleGemPick('All'),
    },
    {
      key: 'jewelry',
      label: 'JEWELRY',
      isActive: activePage === 'jewelry',
      onClick: () => handleNav('jewelry'),
    },
    {
      key: 'diamonds',
      label: 'DIAMONDS',
      isActive: activePage === 'gemstones' && activeGemType === 'Diamond',
      onClick: () => handleGemPick('Diamond'),
    },
    {
      key: 'bespoke',
      label: 'BESPOKE',
      isActive: activePage === 'bespoke',
      onClick: () => handleNav('bespoke'),
    },
    {
      key: 'gifts',
      label: 'GIFTS',
      isActive: false,
      onClick: () => handleJewelryPick('All'),
    },
  ];

  return (
    <>
      {/* Tier 1: Slim Deep Emerald Announcement Utility Strip (scrolls away on mobile to keep mobile sticky compact) */}
      <div className="bg-[#00271E] text-white text-[11px] tracking-[0.08em]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="truncate font-medium uppercase">
            Complimentary Insured Worldwide Delivery · GIA &amp; IGI Certified
          </p>
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <span className="text-white/85">
              Speak with a Gemologist:{' '}
              <span className="font-mono text-white">+1 (212) 575-1672</span>
            </span>
            <button
              type="button"
              onClick={() => handleNav('bespoke')}
              className="underline underline-offset-4 text-white hover:text-[#FFD799] transition-colors cursor-pointer whitespace-nowrap"
            >
              Book Private Viewing
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Luxury Header Wrapper */}
      <div
        className="sticky top-0 z-40 bg-white border-b border-[#DEDCE2]"
        onMouseLeave={() => {
          setOpenMenu(null);
          setCurrencyOpen(false);
        }}
      >
        {/* Tier 2: Editorial Centered Brand Bar */}
        <header className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] lg:h-[74px] grid grid-cols-3 items-center gap-4">
          {/* Left Zone: Editorial Utility Links (Desktop) / Mobile Hamburger */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#00271E] hover:bg-[#EFEDF1] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="hidden lg:flex items-center gap-6 text-[11px] font-medium tracking-[0.12em] uppercase text-[#2F3033]">
              <button
                type="button"
                onClick={() => handleNav('bespoke')}
                className="hover:text-[#00271E] transition-colors cursor-pointer whitespace-nowrap"
              >
                Appointments
              </button>
              <button
                type="button"
                onClick={() => handleNav('journal')}
                className={`transition-colors cursor-pointer whitespace-nowrap pb-0.5 border-b ${
                  activePage === 'journal'
                    ? 'text-[#00271E] font-semibold border-[#00271E]'
                    : 'border-transparent hover:text-[#00271E]'
                }`}
              >
                The Journal
              </button>
            </div>
          </div>

          {/* Center Zone: Octagonal Crest + Serif Haute Joaillerie Wordmark */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00271E]"
            >
              <BrandEmblem size={28} />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[23px] sm:text-[26px] font-medium tracking-[0.03em] text-[#00271E] whitespace-nowrap">
                  Gemstone
                </span>
                <span className="text-[9px] tracking-[0.22em] uppercase text-[#9B7846] mt-0.5 whitespace-nowrap">
                  Haute Joaillerie
                </span>
              </span>
            </button>
          </div>

          {/* Right Zone: Currency, Search, Account, Wishlist, Shopping Bag */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 text-[#2F3033]">
            {/* Currency Switcher */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setCurrencyOpen((prev) => !prev)}
                aria-label="Select currency"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-[#2F3033] hover:text-[#00271E] transition-colors cursor-pointer py-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-[#765A2B]" />
                <span className="font-mono">{currency}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>
              {currencyOpen && (
                <div className="absolute right-0 top-full mt-1 w-24 bg-white border border-[#DEDCE2] shadow-md py-1 z-50">
                  {CURRENCIES.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 text-left text-xs font-mono hover:bg-[#EFEDF1] cursor-pointer ${
                        currency === code ? 'text-[#00271E] font-bold bg-[#FAF9FD]' : 'text-[#2F3033]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search gemstones"
              className="p-1.5 hover:text-[#00271E] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => handleNav('account')}
              aria-label="Client account"
              className="hidden sm:inline-flex p-1.5 hover:text-[#00271E] transition-colors cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => handleNav('account')}
              aria-label={`Saved wishlist (${wishlist.length})`}
              className="hidden sm:inline-flex items-center gap-1 p-1.5 hover:text-[#00271E] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-[18px] h-[18px] ${
                  wishlist.length > 0 ? 'fill-[#00271E] text-[#00271E]' : ''
                }`}
                strokeWidth={1.7}
              />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag with ${bagCount} items`}
              className="inline-flex items-center gap-1.5 p-1.5 hover:text-[#00271E] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.7} />
              <span className="font-mono text-xs tabular-nums font-medium">{bagCount}</span>
            </button>
          </div>
        </header>

        {/* Tier 3: Centered Category Navigation Bar (Desktop) */}
        <nav
          aria-label="Category navigation"
          className="hidden lg:block border-t border-[#EFEDF1] bg-white"
        >
          <div className="max-w-[1280px] mx-auto px-8 h-12 flex items-center justify-center gap-9">
            {categoryItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onMouseEnter={() => setOpenMenu(item.key)}
                onClick={item.onClick}
                className={`inline-flex items-center gap-1.5 h-full text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                  openMenu === item.key || item.isActive
                    ? 'text-[#00271E] border-[#00271E]'
                    : 'text-[#2F3033] border-transparent hover:text-[#00271E]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`w-3 h-3 opacity-60 transition-transform duration-150 ${
                    openMenu === item.key ? 'rotate-180 opacity-100' : ''
                  }`}
                />
              </button>
            ))}
          </div>
        </nav>

        {/* Expandable Vault Search Strip */}
        {searchOpen && (
          <div className="border-t border-[#DEDCE2] bg-[#FAF9FD] px-4 sm:px-6 lg:px-8 py-3.5">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-2xl mx-auto flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-[#717975] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search certified Emeralds, Ceylon Sapphires, Burmese Rubies, or SKU..."
                className="flex-1 bg-transparent text-sm text-[#2F3033] placeholder:text-[#717975] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#00271E] text-white text-[11px] font-bold tracking-[0.08em] uppercase hover:bg-[#143D33] cursor-pointer"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-[#717975] hover:text-[#00271E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Desktop Editorial Mega-Menus */}
        {openMenu && (
          <div className="hidden lg:block absolute left-0 right-0 bg-white border-b border-[#DEDCE2] shadow-[0_24px_48px_rgba(0,39,30,0.08)]">
            {(() => {
              const actions: MegaMenuActions = {
                onNavigate: handleNav,
                onFilterGemstone: handleGemPick,
                onFilterJewelry: handleJewelryPick,
                onOpenJournal: () => {
                  setOpenMenu(null);
                  setJournalOpen(true);
                },
              };

              if (openMenu === 'engagement') {
                return <EngagementBridalMegaMenu actions={actions} />;
              }
              if (openMenu === 'gemstones') {
                return <GemstonesMegaMenu actions={actions} />;
              }
              if (openMenu === 'diamonds') {
                return <DiamondsMegaMenu actions={actions} />;
              }
              if (openMenu === 'jewelry') {
                return <JewelryMegaMenu actions={actions} />;
              }
              if (openMenu === 'gifts') {
                return <GiftsMegaMenu actions={actions} />;
              }

              return (
                <div className="max-w-[1280px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">

                  {openMenu === 'bespoke' && (
                    <>
                      <div className="col-span-6 border-r border-[#DEDCE2] pr-6">
                        <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#765A2B] mb-4">
                          Bespoke Atelier Services
                        </p>
                        <ul className="space-y-2.5">
                          <li>
                            <button
                              type="button"
                              onClick={() => handleNav('bespoke')}
                              className="text-sm text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                            >
                              Book a Private Gemologist Viewing
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => handleNav('builder')}
                              className="text-sm text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                            >
                              Interactive 3-Step Ring Customizer
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => handleNav('account')}
                              className="text-sm text-[#2F3033] hover:text-[#00271E] cursor-pointer"
                            >
                              Access Saved Ring Blueprints
                            </button>
                          </li>
                        </ul>
                      </div>
                      <div className="col-span-6 bg-[#EFEDF1] p-6 flex flex-col justify-between">
                        <div>
                          <p className="font-serif text-2xl font-medium text-[#00271E] mb-2">
                            Mine-to-Finger Provenance
                          </p>
                          <p className="text-xs text-[#717975] leading-relaxed">
                            Work directly with our graduate gemologists to source rare Colombian
                            emeralds, unheated Ceylon sapphires, and Mogok rubies.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleNav('bespoke')}
                          className="mt-5 self-start px-4 py-2.5 bg-[#765A2B] text-white text-[11px] font-bold tracking-[0.08em] uppercase hover:bg-[#9B7846] cursor-pointer"
                        >
                          Request Private Appointment
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* Mobile Responsive Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#DEDCE2] px-5 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {[
                {
                  key: 'home',
                  label: 'Atelier Home',
                  isActive: activePage === 'home',
                  onClick: () => handleNav('home'),
                },
                {
                  key: 'diamonds',
                  label: 'Certified Diamonds',
                  isActive: activePage === 'gemstones' && activeGemType === 'Diamond',
                  onClick: () => handleGemPick('Diamond'),
                },
                {
                  key: 'journal',
                  label: 'The Journal · Emerald Search',
                  isActive: activePage === 'journal',
                  onClick: () => handleNav('journal'),
                },
                {
                  key: 'gemstones',
                  label: 'Certified Gemstones',
                  isActive: activePage === 'gemstones' && activeGemType !== 'Diamond',
                  onClick: () => handleGemPick('All'),
                },
                {
                  key: 'builder',
                  label: 'Engagement & Ring Builder',
                  isActive: activePage === 'builder',
                  onClick: () => handleNav('builder'),
                },
                {
                  key: 'jewelry',
                  label: 'High Jewelry',
                  isActive: activePage === 'jewelry',
                  onClick: () => handleNav('jewelry'),
                },
                {
                  key: 'bespoke',
                  label: 'Bespoke & Appointments',
                  isActive: activePage === 'bespoke',
                  onClick: () => handleNav('bespoke'),
                },
                {
                  key: 'account',
                  label: 'My Account & Vault',
                  isActive: activePage === 'account',
                  onClick: () => handleNav('account'),
                },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className={`w-full text-left py-3 px-2 text-sm tracking-[0.04em] border-b border-[#EFEDF1] min-h-[44px] cursor-pointer ${
                    item.isActive ? 'text-[#00271E] font-bold' : 'text-[#2F3033]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold tracking-[0.06em] uppercase text-[#765A2B]">
                Currency
              </span>
              <div className="flex items-center gap-1.5">
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-2.5 py-1 text-xs font-mono border cursor-pointer ${
                      currency === code
                        ? 'bg-[#00271E] text-white border-[#00271E]'
                        : 'bg-white text-[#2F3033] border-[#DEDCE2]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Editorial Journal Modal */}
      {journalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#040A08]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setJournalOpen(false)}
        >
          <div
            className="bg-white border border-[#DEDCE2] max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DEDCE2] pb-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#765A2B]">
                  The Atelier Journal
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#00271E] mt-1">
                  Gemological Provenance &amp; Buying Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setJournalOpen(false)}
                aria-label="Close journal"
                className="w-9 h-9 border border-[#DEDCE2] flex items-center justify-center text-[#00271E] hover:bg-[#EFEDF1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5 text-sm text-[#717975] leading-relaxed">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#00271E] mb-1">
                  01. Colombian &amp; Zambian Emeralds
                </h3>
                <p>
                  Prized for velvety bluish-green saturation, emeralds are evaluated primarily on
                  hue depth, transparency, and oil clarity grade. AGL and GIA origin reports certify
                  minor or insignificant cedarwood oil enhancement.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#00271E] mb-1">
                  02. Unheated Ceylon Sapphires &amp; Mogok Rubies
                </h3>
                <p>
                  Less than 2% of gem-quality corundum emerges from the earth with vivid royal blue
                  or pigeon-blood crimson color requiring zero thermal treatment. Every unheated
                  stone in our vault carries independent laboratory certification.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#00271E] mb-1">
                  03. Custom Millimeter Mounting
                </h3>
                <p>
                  Colored gemstones are cut for optical beauty rather than standardized widths. Our
                  bench jewelers mill each prong basket to the exact millimeter profile of your
                  selected stone.
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setJournalOpen(false);
                  handleNav('gemstones');
                }}
                className="px-5 py-2.5 bg-[#00271E] text-white text-xs font-bold tracking-[0.08em] uppercase hover:bg-[#143D33] cursor-pointer"
              >
                Explore Certified Vault
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
