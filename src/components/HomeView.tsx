import React, { useEffect, useState } from 'react';
import { ArrowRight, Heart, Pause, Play } from 'lucide-react';
import {
  ATELIER_IMAGE,
  FILM_EMERALD_IMAGE,
  FILM_RUBY_IMAGE,
  FILM_SAPPHIRE_IMAGE,
  HERO_IMAGE,
  type GemstoneItem,
  type GemstoneType,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { GemCardMedia, ResilientImage } from './GemVisual';
import type { ActivePage } from './Navbar';
import { ShopByGemstoneShapeSection } from './ShopByGemstoneShapeSection';
import { HeirloomShowcaseSection } from './HeirloomShowcaseSection';
import { ShopDiamondsByShapeSection } from './ShopDiamondsByShapeSection';
import { BannerSparkleOverlay, type SparklePoint } from './BannerSparkleOverlay';

interface HomeViewProps {
  onNavigate: (page: ActivePage) => void;
  onFilterGemstone: (type: GemstoneType | 'All', shape?: string) => void;
  onInspectGem: (gem: GemstoneItem) => void;
  onStartRingWithGem: (gem: GemstoneItem) => void;
}

interface FilmScene {
  id: string;
  kicker: string;
  title: string;
  description: string;
  imageUrl: string;
  gemType: GemstoneType | 'All';
  sceneLabel: string;
  tone: 'dark' | 'light';
  objectPosition: string;
  originClass: string;
  sparkles: SparklePoint[];
}

const ATELIER_FILM_SCENES: FilmScene[] = [
  {
    id: 'emeralds',
    kicker: 'EVER GREEN AND EXCEPTIONAL',
    title: 'Emeralds',
    description:
      'Explore over 14,000 GIA and IGI certified natural loose gemstones—hand-selected for saturation, proportion, and provenance—or commission a bespoke heirloom setting.',
    imageUrl: FILM_EMERALD_IMAGE,
    gemType: 'Emerald',
    sceneLabel: '01 · Emeralds',
    tone: 'dark',
    objectPosition: 'object-center',
    originClass: 'origin-[68%_48%]',
    sparkles: [
      { id: 'em-1', posClass: 'left-[64%] top-[34%]', sizeClass: 'w-7 h-7 sm:w-9 sm:h-9', timingClass: '[animation-duration:3.1s] [animation-delay:0.2s]', tint: 'emerald' },
      { id: 'em-2', posClass: 'left-[75%] top-[44%]', sizeClass: 'w-5 h-5 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.7s] [animation-delay:1.1s]', tint: 'white' },
      { id: 'em-3', posClass: 'left-[58%] top-[55%]', sizeClass: 'w-6 h-6 sm:w-8 sm:h-8', timingClass: '[animation-duration:2.9s] [animation-delay:1.9s]', tint: 'white' },
      { id: 'em-4', posClass: 'left-[71%] top-[62%]', sizeClass: 'w-4 h-4 sm:w-6 sm:h-6', timingClass: '[animation-duration:4.1s] [animation-delay:0.7s]', tint: 'emerald' },
    ],
  },
  {
    id: 'sapphires',
    kicker: 'UNHEATED CEYLON PROVENANCE',
    title: 'Royal Sapphires',
    description:
      'Velvet cornflower and royal blue corundum sourced directly from Ratnapura lapidaries, accompanied by independent GIA and Gübelin origin dossiers.',
    imageUrl: FILM_SAPPHIRE_IMAGE,
    gemType: 'Blue Sapphire',
    sceneLabel: '02 · Sapphires',
    tone: 'dark',
    objectPosition: 'object-center',
    originClass: 'origin-[66%_50%]',
    sparkles: [
      { id: 'sp-1', posClass: 'left-[62%] top-[36%]', sizeClass: 'w-7 h-7 sm:w-9 sm:h-9', timingClass: '[animation-duration:3.2s] [animation-delay:0.3s]', tint: 'ice' },
      { id: 'sp-2', posClass: 'left-[73%] top-[48%]', sizeClass: 'w-6 h-6 sm:w-8 sm:h-8', timingClass: '[animation-duration:2.8s] [animation-delay:1.4s]', tint: 'white' },
      { id: 'sp-3', posClass: 'left-[66%] top-[60%]', sizeClass: 'w-5 h-5 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.9s] [animation-delay:0.8s]', tint: 'ice' },
      { id: 'sp-4', posClass: 'left-[79%] top-[33%]', sizeClass: 'w-4 h-4 sm:w-5 sm:h-5', timingClass: '[animation-duration:3.5s] [animation-delay:2.1s]', tint: 'white' },
    ],
  },
  {
    id: 'rubies',
    kicker: 'MOGOK PIGEON BLOOD FIRE',
    title: 'Burmese Rubies',
    description:
      'Rare natural crimson rubies distinguished by vivid fluorescence and heirloom brilliance, custom-mounted to the exact millimeter in platinum or 18K gold.',
    imageUrl: FILM_RUBY_IMAGE,
    gemType: 'Ruby',
    sceneLabel: '03 · Rubies',
    tone: 'dark',
    objectPosition: 'object-center',
    originClass: 'origin-[68%_50%]',
    sparkles: [
      { id: 'rb-1', posClass: 'left-[65%] top-[37%]', sizeClass: 'w-7 h-7 sm:w-9 sm:h-9', timingClass: '[animation-duration:3.0s] [animation-delay:0.2s]', tint: 'champagne' },
      { id: 'rb-2', posClass: 'left-[74%] top-[51%]', sizeClass: 'w-6 h-6 sm:w-8 sm:h-8', timingClass: '[animation-duration:3.6s] [animation-delay:1.3s]', tint: 'white' },
      { id: 'rb-3', posClass: 'left-[59%] top-[54%]', sizeClass: 'w-5 h-5 sm:w-7 sm:h-7', timingClass: '[animation-duration:2.9s] [animation-delay:2.0s]', tint: 'white' },
      { id: 'rb-4', posClass: 'left-[70%] top-[64%]', sizeClass: 'w-4 h-4 sm:w-6 sm:h-6', timingClass: '[animation-duration:4.0s] [animation-delay:0.9s]', tint: 'champagne' },
    ],
  },
  {
    id: 'bespoke-rings',
    kicker: 'HAND-FORGED HAUTE JOAILLERIE',
    title: 'Bespoke Rings',
    description:
      'Pair any loose certified colored gemstone with our Essential, Majestic, or Nature mountings—crafted to measure with complimentary inside engraving.',
    imageUrl: HERO_IMAGE,
    gemType: 'All',
    sceneLabel: '04 · Bespoke Rings',
    tone: 'light',
    objectPosition: 'object-[68%_center] lg:object-[62%_center]',
    originClass: 'origin-[70%_50%]',
    sparkles: [
      { id: 'br-1', posClass: 'left-[66%] top-[38%]', sizeClass: 'w-7 h-7 sm:w-9 sm:h-9', timingClass: '[animation-duration:3.3s] [animation-delay:0.4s]', tint: 'champagne' },
      { id: 'br-2', posClass: 'left-[76%] top-[49%]', sizeClass: 'w-6 h-6 sm:w-8 sm:h-8', timingClass: '[animation-duration:2.8s] [animation-delay:1.5s]', tint: 'white' },
      { id: 'br-3', posClass: 'left-[62%] top-[58%]', sizeClass: 'w-5 h-5 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.8s] [animation-delay:0.9s]', tint: 'white' },
    ],
  },
  {
    id: 'atelier-craft',
    kicker: 'PRIVATE GEMOLOGIST ATELIER',
    title: 'High Jewelry',
    description:
      'One-of-a-kind necklaces, earrings, and bridal suites created in small editions by master goldsmiths with lifetime ultrasonic care and insured global delivery.',
    imageUrl: ATELIER_IMAGE,
    gemType: 'All',
    sceneLabel: '05 · Atelier Craft',
    tone: 'light',
    objectPosition: 'object-[62%_60%] lg:object-[58%_58%]',
    originClass: 'origin-[66%_55%]',
    sparkles: [
      { id: 'ac-1', posClass: 'left-[64%] top-[44%]', sizeClass: 'w-7 h-7 sm:w-9 sm:h-9', timingClass: '[animation-duration:3.4s] [animation-delay:0.3s]', tint: 'white' },
      { id: 'ac-2', posClass: 'left-[75%] top-[56%]', sizeClass: 'w-6 h-6 sm:w-8 sm:h-8', timingClass: '[animation-duration:3.0s] [animation-delay:1.4s]', tint: 'champagne' },
      { id: 'ac-3', posClass: 'left-[58%] top-[64%]', sizeClass: 'w-5 h-5 sm:w-7 sm:h-7', timingClass: '[animation-duration:3.9s] [animation-delay:2.1s]', tint: 'white' },
    ],
  },
];

const ATELIER_SPLIT_SPARKLES: SparklePoint[] = [
  { id: 'split-1', posClass: 'left-[38%] top-[42%]', sizeClass: 'w-6 h-6 sm:w-8 sm:h-8', timingClass: '[animation-duration:3.4s] [animation-delay:0.4s]', tint: 'white' },
  { id: 'split-2', posClass: 'left-[64%] top-[56%]', sizeClass: 'w-5 h-5 sm:w-7 sm:h-7', timingClass: '[animation-duration:4.1s] [animation-delay:1.6s]', tint: 'champagne' },
  { id: 'split-3', posClass: 'left-[52%] top-[30%]', sizeClass: 'w-4 h-4 sm:w-6 sm:h-6', timingClass: '[animation-duration:3.1s] [animation-delay:2.4s]', tint: 'white' },
];

export function HomeView({
  onNavigate,
  onFilterGemstone,
  onInspectGem,
  onStartRingWithGem,
}: HomeViewProps) {
  const { gemstones, isWishlisted, toggleWishlistGemstone, formatPrice } = useStore();
  const featuredGems = gemstones.filter((g) => g.featured).slice(0, 6);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [prevSceneIndex, setPrevSceneIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const selectScene = (nextIdx: number) => {
    setSceneIndex((curr) => {
      if (curr === nextIdx) return curr;
      setPrevSceneIndex(curr);
      return nextIdx;
    });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => {
        setPrevSceneIndex(prev);
        return (prev + 1) % ATELIER_FILM_SCENES.length;
      });
    }, 5800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeScene = ATELIER_FILM_SCENES[sceneIndex];
  const isLightScene = activeScene.tone === 'light';

  return (
    <div className="bg-[#FAF9FD]">
      {/* Section 1: Cinematic Multi-Scene Atelier Film Hero Banner */}
      <section
        className={`relative overflow-hidden min-h-[540px] lg:min-h-[620px] flex items-center transition-colors duration-700 ${
          isLightScene ? 'bg-[#F3EFE9] text-[#00271E]' : 'bg-[#040A08] text-white'
        }`}
      >
        {/* Crystal-Clear Crossfading Studio Frames with Smooth Dolly-In Approach & Facet Sparkles */}
        {ATELIER_FILM_SCENES.map((scene, idx) => {
          const isCurrent = idx === sceneIndex;
          const isExiting = idx === prevSceneIndex;
          const sceneLight = scene.tone === 'light';
          return (
            <div
              key={scene.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={scene.imageUrl}
                alt={scene.title}
                referrerPolicy="no-referrer"
                decoding="sync"
                className={`w-full h-full object-cover ${scene.objectPosition} ${scene.originClass} contrast-[1.03] saturate-[1.05] ${
                  isCurrent || isExiting ? 'animate-banner-approach' : ''
                } ${!isPlaying ? 'banner-motion-paused' : ''}`}
              />

              {/* Optical Diamond/Gemstone Sparkle Glints & Soft Studio Spotlight Sweep */}
              {isCurrent && (
                <BannerSparkleOverlay
                  points={scene.sparkles}
                  paused={!isPlaying}
                  tone={scene.tone}
                  showSweep
                />
              )}

              {/* Localized left-side text scrim only—leaves the gemstone & jewelry subject 100% untouched and crystal-clear */}
              {sceneLight ? (
                <div className="absolute inset-y-0 left-0 z-[3] w-full lg:w-[54%] bg-gradient-to-r from-[#FAF9FD]/95 via-[#FAF9FD]/75 via-60% to-transparent" />
              ) : (
                <div className="absolute inset-y-0 left-0 z-[3] w-full lg:w-[46%] bg-gradient-to-r from-[#040A08]/65 via-[#040A08]/25 via-60% to-transparent" />
              )}
              {/* Minimal bottom edge gradient strictly behind the reel scene switcher */}
              <div
                className={`absolute inset-x-0 bottom-0 z-[3] h-24 bg-gradient-to-t ${
                  sceneLight ? 'from-[#FAF9FD]/85 via-[#FAF9FD]/35 to-transparent' : 'from-[#040A08]/65 to-transparent'
                }`}
              />
            </div>
          );
        })}

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-xl">
            <p
              className={`text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase mb-4 transition-colors duration-500 ${
                isLightScene ? 'text-[#765A2B]' : 'text-[#A5CFC1]'
              }`}
            >
              {activeScene.kicker}
            </p>
            <h1
              className={`font-serif text-[clamp(3rem,5.5vw,4.75rem)] leading-[1.04] font-normal mb-5 transition-colors duration-500 ${
                isLightScene ? 'text-[#00271E]' : 'text-white'
              }`}
            >
              {activeScene.title}
            </h1>
            <p
              className={`text-[15px] sm:text-base leading-[1.7] max-w-[46ch] mb-9 transition-colors duration-500 ${
                isLightScene ? 'text-[#2F3033]' : 'text-white/90'
              }`}
            >
              {activeScene.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onFilterGemstone(activeScene.gemType)}
                className={`px-7 py-3.5 text-white text-[11px] font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap min-h-[46px] ${
                  isLightScene
                    ? 'bg-[#00271E] hover:bg-[#143D33]'
                    : 'bg-[#765A2B] hover:bg-[#9B7846]'
                }`}
              >
                Search Loose Gemstones
              </button>
              <button
                type="button"
                onClick={() => onNavigate('builder')}
                className={`px-7 py-3.5 border text-[11px] font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap min-h-[46px] ${
                  isLightScene
                    ? 'border-[#00271E] bg-white/85 text-[#00271E] hover:bg-[#00271E] hover:text-white'
                    : 'border-white/70 hover:border-white hover:bg-white/10 text-white'
                }`}
              >
                Begin Bespoke Ring
              </button>
            </div>
          </div>

          {/* Bottom Reel Scene Switcher & Atelier Film Play/Pause Control */}
          <div
            className={`mt-12 lg:mt-16 pt-6 border-t flex flex-wrap items-center justify-between gap-4 transition-colors duration-500 ${
              isLightScene ? 'border-[#00271E]/15' : 'border-white/15'
            }`}
          >
            <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto">
              {ATELIER_FILM_SCENES.map((scene, idx) => {
                const isActiveTab = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => selectScene(idx)}
                    className={`relative text-left py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActiveTab
                        ? isLightScene
                          ? 'text-[#00271E]'
                          : 'text-white'
                        : isLightScene
                          ? 'text-[#2F3033]/65 hover:text-[#00271E]'
                          : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[11px] tracking-[0.08em] uppercase">
                      {scene.sceneLabel}
                    </span>
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[2px] ${
                        isActiveTab
                          ? isLightScene
                            ? 'bg-[#00271E]/20'
                            : 'bg-white/20'
                          : 'bg-transparent'
                      }`}
                    >
                      {isActiveTab && (
                        <span
                          key={`progress-${sceneIndex}`}
                          className={`block h-full w-full animate-reel-progress ${
                            !isPlaying ? 'banner-motion-paused' : ''
                          } ${isLightScene ? 'bg-[#00271E]' : 'bg-[#A5CFC1]'}`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause Atelier Film' : 'Play Atelier Film'}
              className={`inline-flex items-center gap-2 px-3.5 py-2 border text-[11px] font-mono tracking-[0.12em] uppercase transition-colors cursor-pointer shrink-0 ${
                isLightScene
                  ? 'bg-[#00271E] border-[#00271E] text-white hover:bg-[#143D33]'
                  : 'bg-[#00271E]/85 border-[#A5CFC1]/35 text-white hover:bg-[#143D33]'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>Atelier Film</span>
            </button>
          </div>
        </div>
      </section>

      {/* Provenance Strip */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-[#DEDCE2]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-serif text-xl font-medium text-[#00271E]">GIA, AGL &amp; Gübelin</p>
            <p className="text-xs text-[#717975] mt-1 leading-relaxed">
              Independent laboratory origin and treatment dossier included with every stone.
            </p>
          </div>
          <div>
            <p className="font-serif text-xl font-medium text-[#00271E]">Direct Mine Sourcing</p>
            <p className="text-xs text-[#717975] mt-1 leading-relaxed">
              Curated directly from Ratnapura, Muzo, Mogok, and Merelani lapidaries.
            </p>
          </div>
          <div>
            <p className="font-serif text-xl font-medium text-[#00271E]">Hand-Forged Settings</p>
            <p className="text-xs text-[#717975] mt-1 leading-relaxed">
              Custom contoured to the exact millimeter dimensions of your chosen gemstone.
            </p>
          </div>
          <div>
            <p className="font-serif text-xl font-medium text-[#00271E]">Insured Global Delivery</p>
            <p className="text-xs text-[#717975] mt-1 leading-relaxed">
              Complimentary armored courier shipping and 30-day evaluation window.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Shop by Gemstone & Shop by Shape Showcase */}
      <ShopByGemstoneShapeSection
        onFilterGemstone={(type, shape) => onFilterGemstone(type, shape)}
        onBrowseAllShapes={() => onNavigate('gemstones')}
      />

      {/* Section 3: Featured Certified Gemstones Grid */}
      <section className="bg-white border-b border-[#DEDCE2] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#765A2B] mb-2">
                Curated Vault Selection
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#00271E]">
                Featured Certified Gemstones
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gemstones')}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase text-[#00271E] hover:text-[#765A2B] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>View Full Vault ({gemstones.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredGems.map((gem) => {
              const saved = isWishlisted(gem.id);
              return (
                <article
                  key={gem.id}
                  className="group bg-[#FAF9FD] border border-[#DEDCE2] flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onInspectGem(gem)}
                      className="block w-full text-left cursor-pointer"
                    >
                      <GemCardMedia gem={gem} />
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleWishlistGemstone(gem)}
                      aria-label={saved ? `Remove ${gem.title} from wishlist` : `Save ${gem.title} to wishlist`}
                      className="absolute top-3 right-3 w-10 h-10 bg-white/95 border border-[#DEDCE2] flex items-center justify-center text-[#00271E] hover:border-[#00271E] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${saved ? 'fill-[#00271E] text-[#00271E]' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-xs font-mono text-[#9B7846] mb-1.5">
                        <span>{gem.origin.split('(')[0].trim()}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="tabular-nums">{gem.carat.toFixed(2)} ct</span>
                        <span aria-hidden="true"> · </span>
                        <span>{gem.certification}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => onInspectGem(gem)}
                        className="text-left font-serif text-xl font-medium text-[#00271E] hover:text-[#765A2B] transition-colors cursor-pointer"
                      >
                        {gem.title}
                      </button>
                      <p className="text-xs text-[#717975] mt-1">
                        {gem.shape} · {gem.treatment}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EFEDF1] flex items-center justify-between gap-3">
                      <span className="font-mono text-[15px] font-medium text-[#00271E] tabular-nums">
                        {formatPrice(gem.price)}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onInspectGem(gem)}
                          className="text-xs font-medium text-[#717975] hover:text-[#00271E] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartRingWithGem(gem)}
                          className="text-xs font-bold text-[#00271E] hover:text-[#765A2B] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Set in Ring
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Create Your Own Heirloom Piece (Interactive Sapphire / Ruby / Emerald Model Showcase) */}
      <HeirloomShowcaseSection
        onNavigate={onNavigate}
        onFilterGemstone={(type, shape) => onFilterGemstone(type, shape)}
        onInspectGem={onInspectGem}
      />

      {/* Section 5: Shop Diamonds by Shape (Interactive 10-Cut Solitaire Ring Switcher) */}
      <ShopDiamondsByShapeSection
        onFilterDiamondShape={(type, shape) => onFilterGemstone(type, shape)}
      />

      {/* Section 6: Bespoke Atelier Craftsmanship Split */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[400px] overflow-hidden bg-[#EFEDF1] border border-[#DEDCE2]">
              <ResilientImage
                src={ATELIER_IMAGE}
                alt="Hand-crafted emerald-cut diamond ring, sapphire pendant necklace, and jeweler sketches on travertine"
                fallbackTitle="Bespoke Atelier Craftsmanship"
                className="w-full h-full object-cover origin-center animate-banner-breath"
              />
              <BannerSparkleOverlay
                points={ATELIER_SPLIT_SPARKLES}
                tone="light"
                showSweep
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#765A2B] mb-3">
              Bespoke Atelier &amp; Private Sourcing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#00271E] leading-tight mb-5">
              Colour, Composed for Eternity.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#717975] mb-8">
              Unlike mass-cast mountings built to approximate sizes, every Gemstone ring is milled
              and hand-set around the exact millimeter profile of your chosen stone. Save multiple
              custom ring drafts to your private account or book a one-on-one session with our
              graduate gemologists.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[#DEDCE2] py-6 mb-8">
              <div>
                <p className="text-xs font-mono text-[#9B7846] mb-1">01</p>
                <p className="text-sm font-bold text-[#00271E]">Select Stone</p>
                <p className="text-xs text-[#717975] mt-1">
                  Compare origin, clarity, and lab certificates.
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-[#9B7846] mb-1">02</p>
                <p className="text-sm font-bold text-[#00271E]">Choose Mounting</p>
                <p className="text-xs text-[#717975] mt-1">
                  Solitaire, pavé, halo, or three-stone in 18K or Platinum.
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-[#9B7846] mb-1">03</p>
                <p className="text-sm font-bold text-[#00271E]">Save or Commission</p>
                <p className="text-xs text-[#717975] mt-1">
                  Store designs in your account or order directly.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('builder')}
                className="px-6 py-3.5 bg-[#00271E] text-white text-xs font-bold tracking-[0.08em] uppercase hover:bg-[#143D33] transition-colors cursor-pointer min-h-[44px]"
              >
                Begin Bespoke Ring
              </button>
              <button
                type="button"
                onClick={() => onNavigate('bespoke')}
                className="px-6 py-3.5 border border-[#00271E] bg-white text-[#00271E] text-xs font-bold tracking-[0.08em] uppercase hover:bg-[#00271E] hover:text-white transition-colors cursor-pointer min-h-[44px]"
              >
                Private Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
