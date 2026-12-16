import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import sapphireModelImg from '../assets/images/heirloom_modest_sapphire_1797328439647.jpg';
import rubyModelImg from '../assets/images/heirloom_modest_ruby_1797328439211.jpg';
import emeraldModelImg from '../assets/images/heirloom_modest_emerald_1797328440671.jpg';
import type { GemstoneItem, GemstoneType } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { ActivePage } from './Navbar';
import { BannerSparkleOverlay, type SparklePoint } from './BannerSparkleOverlay';

const HEIRLOOM_SPARKLES: Record<'sapphire' | 'ruby' | 'emerald', SparklePoint[]> = {
  sapphire: [
    { id: 'hs-1', posClass: 'left-[48%] top-[54%]', sizeClass: 'w-6 h-6 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.2s] [animation-delay:0.3s]', tint: 'ice' },
    { id: 'hs-2', posClass: 'left-[57%] top-[48%]', sizeClass: 'w-5 h-5', timingClass: '[animation-duration:3.8s] [animation-delay:1.5s]', tint: 'white' },
    { id: 'hs-3', posClass: 'left-[44%] top-[61%]', sizeClass: 'w-4 h-4', timingClass: '[animation-duration:2.9s] [animation-delay:2.1s]', tint: 'white' },
  ],
  ruby: [
    { id: 'hr-1', posClass: 'left-[49%] top-[53%]', sizeClass: 'w-6 h-6 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.1s] [animation-delay:0.2s]', tint: 'champagne' },
    { id: 'hr-2', posClass: 'left-[56%] top-[47%]', sizeClass: 'w-5 h-5', timingClass: '[animation-duration:3.7s] [animation-delay:1.4s]', tint: 'white' },
    { id: 'hr-3', posClass: 'left-[43%] top-[60%]', sizeClass: 'w-4 h-4', timingClass: '[animation-duration:3.0s] [animation-delay:2.2s]', tint: 'champagne' },
  ],
  emerald: [
    { id: 'he-1', posClass: 'left-[50%] top-[54%]', sizeClass: 'w-6 h-6 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.3s] [animation-delay:0.4s]', tint: 'emerald' },
    { id: 'he-2', posClass: 'left-[58%] top-[49%]', sizeClass: 'w-5 h-5', timingClass: '[animation-duration:3.9s] [animation-delay:1.6s]', tint: 'white' },
    { id: 'he-3', posClass: 'left-[45%] top-[60%]', sizeClass: 'w-4 h-4', timingClass: '[animation-duration:2.9s] [animation-delay:2.3s]', tint: 'white' },
  ],
};

interface HeirloomShowcaseSectionProps {
  onNavigate: (page: ActivePage) => void;
  onFilterGemstone: (type: GemstoneType | 'All', shape?: string) => void;
  onInspectGem: (gem: GemstoneItem) => void;
}

type HeirloomKey = 'sapphire' | 'ruby' | 'emerald';

interface HeirloomStory {
  key: HeirloomKey;
  indexLabel: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  gemType: GemstoneType;
  modelImage: string;
  modelAlt: string;
  stoneThumb: string;
  stoneSpecTitle: string;
  stonePrice: number;
}

const HEIRLOOM_STORIES: HeirloomStory[] = [
  {
    key: 'sapphire',
    indexLabel: '01.',
    tabLabel: 'Sapphire',
    kicker: 'Natural Sapphire',
    headline: 'Velvet Royal Blue',
    description:
      'Saturated Ceylon and Kashmir blues selected for depth and radiance, with independent GIA origin and treatment reports.',
    ctaLabel: 'Shop Sapphires',
    gemType: 'Blue Sapphire',
    modelImage: sapphireModelImg,
    modelAlt: 'Model wearing a bespoke royal Ceylon blue sapphire and diamond three-stone ring',
    stoneThumb: '/assets/gems/gem-sapphire.png?v=hd2',
    stoneSpecTitle: '4.85 Carat Natural Ceylon Sapphire — Oval',
    stonePrice: 12450,
  },
  {
    key: 'ruby',
    indexLabel: '02.',
    tabLabel: 'Ruby',
    kicker: 'Natural Ruby',
    headline: 'Pigeon-Blood Fire',
    description:
      'Rare natural crimson rubies prized for vivid fluorescence and heirloom presence, hand-sourced with full mine-to-finger provenance.',
    ctaLabel: 'Shop Rubies',
    gemType: 'Ruby',
    modelImage: rubyModelImg,
    modelAlt: 'Model wearing a bespoke Burmese pigeon-blood ruby and diamond halo ring',
    stoneThumb: '/assets/gems/gem-ruby.png?v=hd2',
    stoneSpecTitle: '3.20 Carat Natural Burmese Ruby — Cushion',
    stonePrice: 14800,
  },
  {
    key: 'emerald',
    indexLabel: '03.',
    tabLabel: 'Emerald',
    kicker: 'Natural Emerald',
    headline: 'Vivid Garden Green',
    description:
      'Lush greens full of natural character, chosen for colour and life, with every treatment clearly disclosed.',
    ctaLabel: 'Shop Emeralds',
    gemType: 'Emerald',
    modelImage: emeraldModelImg,
    modelAlt: 'Model wearing a bespoke Colombian Muzo emerald and diamond ring',
    stoneThumb: '/assets/gems/gem-emerald.png?v=hd2',
    stoneSpecTitle: '9.9 Carat Natural Untreated Emerald — Oval',
    stonePrice: 10602,
  },
];

export function HeirloomShowcaseSection({
  onNavigate,
  onFilterGemstone,
  onInspectGem,
}: HeirloomShowcaseSectionProps) {
  const { gemstones, formatPrice } = useStore();
  const [activeKey, setActiveKey] = useState<HeirloomKey>('emerald');

  const activeStory =
    HEIRLOOM_STORIES.find((story) => story.key === activeKey) ?? HEIRLOOM_STORIES[2];

  const handleOpenFeaturedStone = () => {
    const match = gemstones.find((g) => g.type === activeStory.gemType);
    if (match) {
      onInspectGem(match);
    } else {
      onFilterGemstone(activeStory.gemType);
    }
  };

  return (
    <section className="bg-[#F6F6F5] border-b border-[#DEDCE2] py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] sm:text-xs font-mono tracking-[0.16em] uppercase text-[#765A2B] mb-3">
            Bespoke Atelier · Handpicked &amp; Handcrafted
          </p>
          <h2 className="font-serif text-3xl sm:text-[42px] font-normal text-[#00271E] leading-[1.12]">
            Create Your Own Heirloom Piece
          </h2>
          <p className="text-sm sm:text-[15px] text-[#555B58] leading-[1.7] mt-3.5">
            Pair any certified loose gemstone from our vault with a signature solitaire, three-stone,
            or halo setting—crafted in recycled 18k gold or platinum by our master jewelers.
          </p>
        </div>

        {/* 3-Column Interactive Showcase */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: 01. Sapphire / 02. Ruby / 03. Emerald */}
          <div
            role="tablist"
            aria-label="Select heirloom gemstone"
            className="lg:col-span-3 flex flex-row lg:flex-col justify-center gap-6 sm:gap-10 lg:gap-8"
          >
            {HEIRLOOM_STORIES.map((story) => {
              const isSelected = story.key === activeKey;
              return (
                <button
                  key={story.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(story.key)}
                  className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00271E] py-1 transition-colors"
                >
                  <span
                    className={`block font-mono text-[11px] tracking-[0.12em] mb-1 transition-colors ${
                      isSelected
                        ? 'text-[#00271E] font-medium'
                        : 'text-[#717975] group-hover:text-[#00271E]'
                    }`}
                  >
                    {story.indexLabel}
                  </span>
                  <span
                    className={`block font-serif text-2xl sm:text-[32px] leading-none transition-colors ${
                      isSelected
                        ? 'text-[#00271E] font-medium'
                        : 'text-[#717975]/80 font-normal group-hover:text-[#00271E]'
                    }`}
                  >
                    {story.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center Column: Editorial Model Portrait + Floating Gemstone Pill */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-[440px] mx-auto rounded-xl overflow-hidden bg-[#0E1915] shadow-[0_24px_60px_rgba(0,39,30,0.14)]">
              {HEIRLOOM_STORIES.map((story) => {
                const isCurrent = story.key === activeKey;
                return (
                  <img
                    key={story.key}
                    src={story.modelImage}
                    alt={story.modelAlt}
                    aria-hidden={!isCurrent}
                    referrerPolicy="no-referrer"
                    decoding="sync"
                    className={`absolute inset-0 w-full h-full object-cover object-top origin-[50%_45%] contrast-[1.02] saturate-[1.04] transition-opacity duration-700 ease-out ${
                      isCurrent ? 'opacity-100 z-[1] animate-banner-breath' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Delicate Gemstone Facet Sparkle Glints & Soft Sheen */}
              <BannerSparkleOverlay
                points={HEIRLOOM_SPARKLES[activeKey]}
                tone="dark"
                showSweep
              />

              {/* Subtle bottom gradient behind floating stone capsule */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 z-[2] bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
              />

              {/* Floating White Featured Stone Bar */}
              <button
                type="button"
                onClick={handleOpenFeaturedStone}
                className="group absolute bottom-4 left-4 right-4 z-[3] bg-white/95 hover:bg-white backdrop-blur-sm rounded-full p-2 pr-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.24)] flex items-center justify-between gap-3 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#F3F2F6] border border-[#E5E3EA] flex items-center justify-center shrink-0 p-1.5">
                    <img
                      src={activeStory.stoneThumb}
                      alt={activeStory.tabLabel}
                      referrerPolicy="no-referrer"
                      decoding="sync"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-[13px] font-medium text-[#1E2320] truncate">
                      {activeStory.stoneSpecTitle}
                    </p>
                    <p className="text-xs font-mono font-medium text-[#765A2B] tabular-nums mt-0.5">
                      {formatPrice(activeStory.stonePrice)}
                    </p>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-[#00271E] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Synchronized Gemstone Story & Shop CTA */}
          <div className="lg:col-span-4 lg:pl-4 text-center lg:text-left">
            <p className="text-xs font-bold tracking-[0.03em] text-[#00271E] mb-2.5">
              {activeStory.kicker}
            </p>
            <h3 className="font-serif text-3xl sm:text-[36px] font-normal text-[#00271E] leading-[1.14] mb-4">
              {activeStory.headline}
            </h3>
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[#555B58] max-w-[34ch] mx-auto lg:mx-0 mb-7">
              {activeStory.description}
            </p>
            <button
              type="button"
              onClick={() => onFilterGemstone(activeStory.gemType)}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#00271E] hover:bg-[#143D33] text-white text-xs font-bold tracking-[0.04em] transition-colors cursor-pointer min-h-[42px]"
            >
              {activeStory.ctaLabel}
            </button>
          </div>
        </div>

        {/* Bottom Centered Dual CTA Row */}
        <div className="mt-11 lg:mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('gemstones')}
            className="px-7 py-3.5 bg-[#00271E] hover:bg-[#143D33] text-white text-[11px] font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer min-h-[46px]"
          >
            Start with a Gemstone
          </button>
          <button
            type="button"
            onClick={() => onNavigate('builder')}
            className="px-7 py-3.5 border border-[#00271E] bg-white hover:bg-[#00271E] text-[#00271E] hover:text-white text-[11px] font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer min-h-[46px]"
          >
            Start with a Setting
          </button>
        </div>
      </div>
    </section>
  );
}
