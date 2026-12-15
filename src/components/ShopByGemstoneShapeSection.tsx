import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, ShoppingCart, X } from 'lucide-react';
import {
  ATELIER_IMAGE,
  BRIDAL_EMERALD_HALO_IMAGE,
  BRIDAL_EMERALD_RING_IMAGE,
  BRIDAL_GEMSTONE_BANDS_IMAGE,
  BRIDAL_RUBY_RING_IMAGE,
  BRIDAL_SOLITAIRE_IMAGE,
  BRIDAL_WEDDING_BANDS_IMAGE,
  DIFF_BESPOKE_COMMISSION_IMAGE,
  DIFF_CRAFTSMANSHIP_IMAGE,
  DIFF_DIAMOND_GUIDES_IMAGE,
  EMERALD_SILK_BG,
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
  type JewelryPiece,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';

interface ShopByGemstoneShapeSectionProps {
  onFilterGemstone: (type: GemstoneType | 'All', shape?: string) => void;
  onBrowseAllShapes: () => void;
}

interface ShowcaseProduct {
  id: string;
  title: string;
  caratLabel: string;
  price: number;
  imageUrl: string;
  metalLabel: string;
  gemstoneFilter: GemstoneType | 'All';
  shapeFilter?: string;
}

interface GemstoneCategoryDef {
  id: string;
  label: string;
  iconImage: string;
  filterType: GemstoneType | 'All';
  products: ShowcaseProduct[];
}

interface ShapeCategoryDef {
  id: string;
  label: string;
  iconImage: string;
  shapeFilter: string;
  products: ShowcaseProduct[];
}

/* ============================================================================
 * CURATED DATA: 8 GEMSTONES × RELATED LUXURY JEWELRY + 8 SHAPES × RELATED PIECES
 * ============================================================================ */
const GEMSTONE_CATEGORIES: GemstoneCategoryDef[] = [
  {
    id: 'emerald',
    label: 'Emerald',
    iconImage: '/assets/gems/gem-emerald.png?v=hd2',
    filterType: 'Emerald',
    products: [
      { id: 'sg-em-1', title: 'Kafue Solitaire Emerald Ring', caratLabel: '1.85 ct', price: 6850, imageUrl: BRIDAL_EMERALD_RING_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sg-em-2', title: 'Lusaka Step-Cut Emerald Band', caratLabel: '1.40 cttw', price: 5240, imageUrl: BRIDAL_GEMSTONE_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sg-em-3', title: 'Zambezi Emerald Halo Pendant', caratLabel: '2.10 ct', price: 7490, imageUrl: JEWEL_EMERALD_PENDANT, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sg-em-4', title: 'Muzo Royal Emerald Specimen', caratLabel: '2.40 ct', price: 9150, imageUrl: FILM_EMERALD_IMAGE, metalLabel: 'AGL Certified Loose', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sg-em-5', title: 'Chivor Colombian Emerald Vault', caratLabel: '1.68 ct', price: 6250, imageUrl: IMG_EMERALD, metalLabel: 'AGL Certified Loose', gemstoneFilter: 'Emerald', shapeFilter: 'Pear' },
      { id: 'sg-em-6', title: 'Jardin Atelier Emerald Suite', caratLabel: '2.55 ct', price: 11400, imageUrl: ATELIER_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
    ],
  },
  {
    id: 'ruby',
    label: 'Ruby',
    iconImage: '/assets/gems/gem-ruby.png?v=hd2',
    filterType: 'Ruby',
    products: [
      { id: 'sg-rb-1', title: 'Mogok Pigeon-Blood Halo Ring', caratLabel: '1.92 ct', price: 12800, imageUrl: BRIDAL_RUBY_RING_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
      { id: 'sg-rb-2', title: 'Burmese Ruby Diamond Studs', caratLabel: '2.20 cttw', price: 7800, imageUrl: JEWEL_RUBY_STUDS, metalLabel: '18K White Gold', gemstoneFilter: 'Ruby', shapeFilter: 'Round' },
      { id: 'sg-rb-3', title: 'Crimson Crown Cushion Ruby', caratLabel: '2.15 ct', price: 11900, imageUrl: FILM_RUBY_IMAGE, metalLabel: 'Gübelin Certified', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
      { id: 'sg-rb-4', title: 'Royal Ruby Channel Eternity', caratLabel: '1.80 cttw', price: 4650, imageUrl: BRIDAL_GEMSTONE_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
      { id: 'sg-rb-5', title: 'Montepuez Vivid Oval Ruby', caratLabel: '1.56 ct', price: 5400, imageUrl: IMG_RUBY, metalLabel: 'AGL Certified Loose', gemstoneFilter: 'Ruby', shapeFilter: 'Oval' },
      { id: 'sg-rb-6', title: 'Bespoke Ruby Solitaire Draft', caratLabel: '2.05 ct', price: 9600, imageUrl: BRIDAL_RUBY_RING_IMAGE, metalLabel: '18K Rose Gold', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
    ],
  },
  {
    id: 'sapphire',
    label: 'Sapphire',
    iconImage: '/assets/gems/gem-sapphire.png?v=hd2',
    filterType: 'Blue Sapphire',
    products: [
      { id: 'sg-sp-1', title: 'Sovereign Ceylon Halo Ring', caratLabel: '2.60 ct', price: 9850, imageUrl: HERO_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sg-sp-2', title: 'Atelier Three-Stone Sapphire', caratLabel: '2.15 ct', price: 8400, imageUrl: DIFF_CRAFTSMANSHIP_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sg-sp-3', title: 'Ratnapura Royal Oval Sapphire', caratLabel: '2.48 ct', price: 7450, imageUrl: FILM_SAPPHIRE_IMAGE, metalLabel: 'GIA Unheated', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sg-sp-4', title: 'Lumen Sapphire Drop Pendant', caratLabel: '1.65 ct', price: 4250, imageUrl: ATELIER_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sg-sp-5', title: 'Cornflower Cushion Sapphire', caratLabel: '3.12 ct', price: 6850, imageUrl: IMG_SAPPHIRE, metalLabel: 'GIA Certified', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Cushion' },
      { id: 'sg-sp-6', title: 'Sapphire French-Cut Eternity', caratLabel: '2.00 cttw', price: 4850, imageUrl: BRIDAL_GEMSTONE_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Round' },
    ],
  },
  {
    id: 'paraiba',
    label: 'Paraiba',
    iconImage: '/assets/gems/gem-paraiba.png?v=hd2',
    filterType: 'Paraiba Tourmaline',
    products: [
      { id: 'sg-pb-1', title: 'Lagoon Paraiba Three-Stone', caratLabel: '2.40 ct', price: 14200, imageUrl: JEWEL_PARAIBA_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'Paraiba Tourmaline', shapeFilter: 'Emerald Cut' },
      { id: 'sg-pb-2', title: 'Neon Beryl & Emerald Pendant', caratLabel: '1.90 ct', price: 8900, imageUrl: JEWEL_EMERALD_PENDANT, metalLabel: '18K White Gold', gemstoneFilter: 'Paraiba Tourmaline', shapeFilter: 'Oval' },
      { id: 'sg-pb-3', title: 'Brazilian Lagoon Cocktail Ring', caratLabel: '2.85 ct', price: 16500, imageUrl: BRIDAL_EMERALD_RING_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Paraiba Tourmaline', shapeFilter: 'Cushion' },
      { id: 'sg-pb-4', title: 'Collector Neon Paraiba Oval', caratLabel: '1.88 ct', price: 18900, imageUrl: IMG_SAPPHIRE, metalLabel: 'Gübelin Certified', gemstoneFilter: 'Paraiba Tourmaline', shapeFilter: 'Oval' },
      { id: 'sg-pb-5', title: 'Electric Lagoon Bespoke Ring', caratLabel: '2.45 ct', price: 12400, imageUrl: JEWEL_PARAIBA_RING, metalLabel: '18K White Gold', gemstoneFilter: 'Paraiba Tourmaline', shapeFilter: 'Emerald Cut' },
    ],
  },
  {
    id: 'tanzanite',
    label: 'Tanzanite',
    iconImage: '/assets/gems/gem-tanzanite.png?v=hd2',
    filterType: 'Tanzanite',
    products: [
      { id: 'sg-tz-1', title: 'Merelani Royal Cushion Halo', caratLabel: '3.65 ct', price: 6950, imageUrl: JEWEL_TANZANITE_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'Tanzanite', shapeFilter: 'Cushion' },
      { id: 'sg-tz-2', title: 'Kilimanjaro Violet Solitaire', caratLabel: '2.90 ct', price: 5400, imageUrl: FILM_SAPPHIRE_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Tanzanite', shapeFilter: 'Oval' },
      { id: 'sg-tz-3', title: 'Block D Velvet Sapphire-Blue', caratLabel: '3.15 ct', price: 6200, imageUrl: HERO_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Tanzanite', shapeFilter: 'Oval' },
      { id: 'sg-tz-4', title: 'Indigo Atelier Pendant Suite', caratLabel: '2.25 ct', price: 4850, imageUrl: ATELIER_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Tanzanite', shapeFilter: 'Oval' },
      { id: 'sg-tz-5', title: 'Merelani Collector Cushion', caratLabel: '4.10 ct', price: 7800, imageUrl: JEWEL_TANZANITE_RING, metalLabel: 'GIA Certified', gemstoneFilter: 'Tanzanite', shapeFilter: 'Cushion' },
    ],
  },
  {
    id: 'aquamarine',
    label: 'Aquamarine',
    iconImage: '/assets/gems/gem-aquamarine.png?v=hd2',
    filterType: 'Aquamarine',
    products: [
      { id: 'sg-aq-1', title: 'Santa Maria Step-Cut Ring', caratLabel: '3.40 ct', price: 4250, imageUrl: JEWEL_PARAIBA_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'Aquamarine', shapeFilter: 'Emerald Cut' },
      { id: 'sg-aq-2', title: 'Glacier Cushion Halo Ring', caratLabel: '3.12 ct', price: 3680, imageUrl: JEWEL_TANZANITE_RING, metalLabel: '18K White Gold', gemstoneFilter: 'Aquamarine', shapeFilter: 'Cushion' },
      { id: 'sg-aq-3', title: 'Minas Gerais Ice-Blue Oval', caratLabel: '2.85 ct', price: 2950, imageUrl: HERO_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Aquamarine', shapeFilter: 'Oval' },
      { id: 'sg-aq-4', title: 'Luminous Sea-Blue Pendant', caratLabel: '2.85 ct', price: 3400, imageUrl: ATELIER_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Aquamarine', shapeFilter: 'Oval' },
      { id: 'sg-aq-5', title: 'Santa Maria Collector Emerald-Cut', caratLabel: '3.40 ct', price: 4250, imageUrl: IMG_SAPPHIRE, metalLabel: 'GIA Unheated', gemstoneFilter: 'Aquamarine', shapeFilter: 'Emerald Cut' },
    ],
  },
  {
    id: 'padparadscha',
    label: 'Padparadscha',
    iconImage: '/assets/gems/gem-padparadscha.png?v=hd2',
    filterType: 'Padparadscha',
    products: [
      { id: 'sg-pd-1', title: 'Lotus Padparadscha Solitaire', caratLabel: '1.84 ct', price: 8950, imageUrl: IMG_PADPARADSCHA, metalLabel: '18K Rose Gold', gemstoneFilter: 'Padparadscha', shapeFilter: 'Oval' },
      { id: 'sg-pd-2', title: 'Sunset Ceylon Halo Ring', caratLabel: '1.90 ct', price: 10900, imageUrl: BRIDAL_RUBY_RING_IMAGE, metalLabel: '18K Rose Gold', gemstoneFilter: 'Padparadscha', shapeFilter: 'Cushion' },
      { id: 'sg-pd-3', title: 'Apricot Dawn Diamond Band', caratLabel: '2.10 cttw', price: 5650, imageUrl: BRIDAL_WEDDING_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Padparadscha', shapeFilter: 'Round' },
      { id: 'sg-pd-4', title: 'Unheated Lotus Three-Stone', caratLabel: '2.38 ct', price: 11800, imageUrl: DIFF_CRAFTSMANSHIP_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Padparadscha', shapeFilter: 'Oval' },
      { id: 'sg-pd-5', title: 'Ceylon Sunset Collector Oval', caratLabel: '1.72 ct', price: 8250, imageUrl: IMG_PADPARADSCHA, metalLabel: 'GIA Unheated', gemstoneFilter: 'Padparadscha', shapeFilter: 'Oval' },
    ],
  },
  {
    id: 'peridot',
    label: 'Peridot',
    iconImage: '/assets/gems/gem-peridot.png?v=hd2',
    filterType: 'Peridot',
    products: [
      { id: 'sg-pr-1', title: 'Sunlit Kashmiri Peridot Ring', caratLabel: '3.20 ct', price: 2450, imageUrl: JEWEL_PERIDOT_RING, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Peridot', shapeFilter: 'Cushion' },
      { id: 'sg-pr-2', title: 'Meadow Green Oval Peridot', caratLabel: '2.65 ct', price: 1980, imageUrl: JEWEL_EMERALD_PENDANT, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Peridot', shapeFilter: 'Oval' },
      { id: 'sg-pr-3', title: 'Himalayan Cushion Peridot', caratLabel: '3.20 ct', price: 2450, imageUrl: BRIDAL_EMERALD_RING_IMAGE, metalLabel: 'GIA Unheated', gemstoneFilter: 'Peridot', shapeFilter: 'Cushion' },
      { id: 'sg-pr-4', title: 'August Birthstone Band Suite', caratLabel: '2.65 ct', price: 1980, imageUrl: BRIDAL_GEMSTONE_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Peridot', shapeFilter: 'Oval' },
      { id: 'sg-pr-5', title: 'Verdant Pavé Solitaire Ring', caratLabel: '2.65 ct', price: 2950, imageUrl: JEWEL_PERIDOT_RING, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Peridot', shapeFilter: 'Oval' },
    ],
  },
];

const SHAPE_CATEGORIES: ShapeCategoryDef[] = [
  {
    id: 'round',
    label: 'Round',
    iconImage: '/assets/gems/shape-round.png?v=hd2',
    shapeFilter: 'Round',
    products: [
      { id: 'sh-rd-1', title: 'Atelier Six-Prong Solitaire', caratLabel: '2.05 ct', price: 9450, imageUrl: BRIDAL_SOLITAIRE_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Diamond', shapeFilter: 'Round' },
      { id: 'sh-rd-2', title: 'Pigeon-Blood Round Halo Studs', caratLabel: '2.20 cttw', price: 7800, imageUrl: JEWEL_RUBY_STUDS, metalLabel: '18K White Gold', gemstoneFilter: 'Ruby', shapeFilter: 'Round' },
      { id: 'sh-rd-3', title: 'Hearts & Arrows GIA Diamond', caratLabel: '1.90 ct', price: 14600, imageUrl: DIFF_DIAMOND_GUIDES_IMAGE, metalLabel: 'GIA Ideal Cut', gemstoneFilter: 'Diamond', shapeFilter: 'Round' },
      { id: 'sh-rd-4', title: 'Ceylon Round Brilliant Sapphire', caratLabel: '1.52 ct', price: 4950, imageUrl: IMG_SAPPHIRE, metalLabel: 'Gübelin Certified', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Round' },
      { id: 'sh-rd-5', title: 'French-Cut Round Pavé Band', caratLabel: '1.25 cttw', price: 2950, imageUrl: BRIDAL_WEDDING_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Diamond', shapeFilter: 'Round' },
    ],
  },
  {
    id: 'oval',
    label: 'Oval',
    iconImage: '/assets/gems/shape-oval.png?v=hd2',
    shapeFilter: 'Oval',
    products: [
      { id: 'sh-ov-1', title: 'Sovereign Oval Sapphire Ring', caratLabel: '2.60 ct', price: 9850, imageUrl: HERO_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sh-ov-2', title: 'Sunlit Oval Peridot Pavé Ring', caratLabel: '2.65 ct', price: 3450, imageUrl: JEWEL_PERIDOT_RING, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Oval' },
      { id: 'sh-ov-3', title: 'Three-Stone Ceylon Oval Ring', caratLabel: '2.15 ct', price: 8400, imageUrl: DIFF_CRAFTSMANSHIP_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sh-ov-4', title: 'Lotus Padparadscha Oval Stone', caratLabel: '1.84 ct', price: 8950, imageUrl: IMG_PADPARADSCHA, metalLabel: 'GIA Unheated', gemstoneFilter: 'Padparadscha', shapeFilter: 'Oval' },
      { id: 'sh-ov-5', title: 'Ratnapura Royal Oval Sapphire', caratLabel: '2.48 ct', price: 7450, imageUrl: FILM_SAPPHIRE_IMAGE, metalLabel: 'GIA Unheated', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
    ],
  },
  {
    id: 'cushion',
    label: 'Cushion',
    iconImage: '/assets/gems/shape-cushion.png?v=hd2',
    shapeFilter: 'Cushion',
    products: [
      { id: 'sh-cu-1', title: 'Merelani Cushion Tanzanite Halo', caratLabel: '3.65 ct', price: 6950, imageUrl: JEWEL_TANZANITE_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'Tanzanite', shapeFilter: 'Cushion' },
      { id: 'sh-cu-2', title: 'Mogok Cushion Ruby Halo Ring', caratLabel: '1.92 ct', price: 12800, imageUrl: BRIDAL_RUBY_RING_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
      { id: 'sh-cu-3', title: 'Burmese Crimson Cushion Stone', caratLabel: '2.15 ct', price: 11900, imageUrl: FILM_RUBY_IMAGE, metalLabel: 'Gübelin Certified', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
      { id: 'sh-cu-4', title: 'Cornflower Cushion Sapphire', caratLabel: '3.12 ct', price: 6850, imageUrl: IMG_SAPPHIRE, metalLabel: 'GIA Certified', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Cushion' },
      { id: 'sh-cu-5', title: 'Antique Cushion Ruby Vault', caratLabel: '1.92 ct', price: 12400, imageUrl: IMG_RUBY, metalLabel: 'AGL Certified', gemstoneFilter: 'Ruby', shapeFilter: 'Cushion' },
    ],
  },
  {
    id: 'emerald',
    label: 'Emerald',
    iconImage: '/assets/gems/shape-emerald.png?v=hd2',
    shapeFilter: 'Emerald Cut',
    products: [
      { id: 'sh-em-1', title: 'Jardin Baguette Emerald Ring', caratLabel: '2.10 ct', price: 11400, imageUrl: BRIDAL_EMERALD_RING_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sh-em-2', title: 'Architectural Diamond Halo Ring', caratLabel: '2.45 ct', price: 14800, imageUrl: BRIDAL_EMERALD_HALO_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Diamond', shapeFilter: 'Emerald Cut' },
      { id: 'sh-em-3', title: 'Zambezi Emerald-Cut Pendant', caratLabel: '2.10 ct', price: 7490, imageUrl: JEWEL_EMERALD_PENDANT, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sh-em-4', title: 'Lagoon Paraiba Step-Cut Ring', caratLabel: '2.40 ct', price: 14200, imageUrl: JEWEL_PARAIBA_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'All', shapeFilter: 'Emerald Cut' },
      { id: 'sh-em-5', title: 'Type IIa Emerald-Cut Diamond', caratLabel: '1.80 ct', price: 16400, imageUrl: DIFF_BESPOKE_COMMISSION_IMAGE, metalLabel: 'GIA D-VVS1', gemstoneFilter: 'Diamond', shapeFilter: 'Emerald Cut' },
    ],
  },
  {
    id: 'pear',
    label: 'Pear',
    iconImage: '/assets/gems/shape-pear.png?v=hd2',
    shapeFilter: 'Pear',
    products: [
      { id: 'sh-pr-1', title: 'Chivor Pear Colombian Emerald', caratLabel: '1.68 ct', price: 6250, imageUrl: IMG_EMERALD, metalLabel: 'AGL Certified', gemstoneFilter: 'Emerald', shapeFilter: 'Pear' },
      { id: 'sh-pr-2', title: 'Lumen Teardrop Sapphire Pendant', caratLabel: '1.65 ct', price: 4250, imageUrl: ATELIER_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Pear' },
      { id: 'sh-pr-3', title: 'Lotus Sunset Pear Padparadscha', caratLabel: '1.90 ct', price: 9650, imageUrl: IMG_PADPARADSCHA, metalLabel: '18K Rose Gold', gemstoneFilter: 'Padparadscha', shapeFilter: 'Pear' },
      { id: 'sh-pr-4', title: 'Bespoke Pear Halo Pendant', caratLabel: '2.05 ct', price: 7200, imageUrl: JEWEL_EMERALD_PENDANT, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Pear' },
      { id: 'sh-pr-5', title: 'Royal Pear Diamond Commission', caratLabel: '1.75 ct', price: 11200, imageUrl: BRIDAL_SOLITAIRE_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Diamond', shapeFilter: 'Pear' },
    ],
  },
  {
    id: 'marquise',
    label: 'Marquise',
    iconImage: '/assets/gems/shape-marquise.png?v=hd2',
    shapeFilter: 'Oval',
    products: [
      { id: 'sh-mq-1', title: 'Regal Marquise-Shoulder Ring', caratLabel: '2.15 ct', price: 8950, imageUrl: DIFF_CRAFTSMANSHIP_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sh-mq-2', title: 'Botanical Leaf Sapphire Ring', caratLabel: '2.40 ct', price: 9400, imageUrl: HERO_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Blue Sapphire', shapeFilter: 'Oval' },
      { id: 'sh-mq-3', title: 'Elongated Solitaire Diamond', caratLabel: '1.85 ct', price: 12200, imageUrl: BRIDAL_SOLITAIRE_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Diamond', shapeFilter: 'Round' },
      { id: 'sh-mq-4', title: 'Verdant Elongated Peridot Ring', caratLabel: '2.65 ct', price: 3450, imageUrl: JEWEL_PERIDOT_RING, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Oval' },
      { id: 'sh-mq-5', title: 'Heirloom Atelier Marquise Suite', caratLabel: '2.30 ct', price: 10800, imageUrl: ATELIER_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Diamond', shapeFilter: 'Emerald Cut' },
    ],
  },
  {
    id: 'asscher',
    label: 'Asscher',
    iconImage: '/assets/gems/shape-asscher.png?v=hd2',
    shapeFilter: 'Emerald Cut',
    products: [
      { id: 'sh-as-1', title: 'Place Vendôme Asscher Halo', caratLabel: '2.35 ct', price: 13900, imageUrl: BRIDAL_EMERALD_HALO_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Diamond', shapeFilter: 'Emerald Cut' },
      { id: 'sh-as-2', title: 'Asscher French-Cut Gem Bands', caratLabel: '2.40 cttw', price: 4850, imageUrl: BRIDAL_GEMSTONE_BANDS_IMAGE, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sh-as-3', title: 'Muzo Octagonal Step Emerald', caratLabel: '2.15 ct', price: 9600, imageUrl: FILM_EMERALD_IMAGE, metalLabel: 'AGL Certified', gemstoneFilter: 'Emerald', shapeFilter: 'Emerald Cut' },
      { id: 'sh-as-4', title: 'Step-Cut Diamond Atelier Ring', caratLabel: '2.00 ct', price: 15200, imageUrl: ATELIER_IMAGE, metalLabel: 'Platinum 950', gemstoneFilter: 'Diamond', shapeFilter: 'Emerald Cut' },
      { id: 'sh-as-5', title: 'Architectural Asscher Diamond', caratLabel: '1.80 ct', price: 16400, imageUrl: DIFF_BESPOKE_COMMISSION_IMAGE, metalLabel: 'GIA D-VVS1', gemstoneFilter: 'Diamond', shapeFilter: 'Emerald Cut' },
    ],
  },
  {
    id: 'radiant',
    label: 'Radiant',
    iconImage: '/assets/gems/shape-radiant.png?v=hd2',
    shapeFilter: 'Radiant',
    products: [
      { id: 'sh-ra-1', title: 'Sovereign Radiant Cut Ring', caratLabel: '2.35 ct', price: 8450, imageUrl: BRIDAL_EMERALD_HALO_IMAGE, metalLabel: '18K White Gold', gemstoneFilter: 'Diamond', shapeFilter: 'Radiant' },
      { id: 'sh-ra-2', title: 'Sunrise Radiant Solitaire', caratLabel: '1.85 ct', price: 8900, imageUrl: JEWEL_PARAIBA_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'All', shapeFilter: 'Radiant' },
      { id: 'sh-ra-3', title: 'Luminous Radiant Pendant', caratLabel: '2.60 ct', price: 7950, imageUrl: JEWEL_EMERALD_PENDANT, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Emerald', shapeFilter: 'Radiant' },
      { id: 'sh-ra-4', title: 'Merelani Radiant Halo Ring', caratLabel: '4.12 ct', price: 7280, imageUrl: JEWEL_TANZANITE_RING, metalLabel: 'Platinum 950', gemstoneFilter: 'Tanzanite', shapeFilter: 'Radiant' },
      { id: 'sh-ra-5', title: 'Canary Radiant Yellow Ring', caratLabel: '2.74 ct', price: 6450, imageUrl: JEWEL_PERIDOT_RING, metalLabel: '18K Yellow Gold', gemstoneFilter: 'Yellow Sapphire', shapeFilter: 'Radiant' },
    ],
  },
];

/* ============================================================================
 * REUSABLE DARK LUXURY PRODUCT CAROUSEL TRAY (4 Cards + < > Pagination)
 * ============================================================================ */
function ExpandableProductTray({
  heading,
  isPinned,
  products,
  onUnpin,
  onInspectFilter,
}: {
  heading: string;
  isPinned: boolean;
  products: ShowcaseProduct[];
  onUnpin: () => void;
  onInspectFilter: (product: ShowcaseProduct) => void;
}) {
  const { addToCart, formatPrice, isWishlisted, toggleWishlistJewelry, setCartOpen } = useStore();
  const [startIndex, setStartIndex] = useState(0);

  // Reset pagination if heading changes and startIndex is out of bounds
  const safeStart = startIndex >= products.length ? 0 : startIndex;
  const visibleCount = Math.min(4, products.length);
  const visibleProducts: ShowcaseProduct[] = [];
  for (let i = 0; i < visibleCount; i += 1) {
    visibleProducts.push(products[(safeStart + i) % products.length]);
  }

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % products.length);
  };

  const handleAddToCart = (item: ShowcaseProduct) => {
    addToCart({
      cartKey: `showcase-${item.id}`,
      itemType: 'jewelry',
      title: item.title,
      subtitle: `${item.caratLabel} · ${item.metalLabel}`,
      price: item.price,
      quantity: 1,
      imageUrl: item.imageUrl,
      meta: {
        jewelryId: item.id,
      },
    });
    setCartOpen(true);
  };

  const handleWishlist = (item: ShowcaseProduct) => {
    const piece: JewelryPiece = {
      id: item.id,
      sku: item.id.toUpperCase(),
      title: item.title,
      category: 'Engagement Rings',
      collection: 'High Jewelry',
      primaryGem: item.caratLabel,
      metalLabel: item.metalLabel,
      caratTotal: parseFloat(item.caratLabel) || 1.8,
      price: item.price,
      readyToShip: true,
      imageUrl: item.imageUrl,
      accentHex: '#00271E',
      description: `${item.title} (${item.caratLabel}) crafted in ${item.metalLabel}.`,
      details: [`${item.caratLabel}`, item.metalLabel],
    };
    void toggleWishlistJewelry(piece);
  };

  return (
    <div className="mt-8 pt-2">
      {/* Sub-heading: ─────── Emerald ─────── */}
      <div className="flex items-center justify-center gap-4 mb-7 relative">
        <span className="w-14 sm:w-24 h-px bg-[#C9A45C]/55" aria-hidden="true" />
        <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-white tracking-[0.02em]">
          {heading}
        </h3>
        <span className="w-14 sm:w-24 h-px bg-[#C9A45C]/55" aria-hidden="true" />
        {isPinned && (
          <button
            type="button"
            onClick={onUnpin}
            aria-label={`Close ${heading} showcase`}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#C9A45C]/50 text-[#F3D999] hover:bg-[#C9A45C]/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Carousel Row with Left & Right Circular Arrows */}
      <div className="relative flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={`Previous ${heading} creations`}
          className="hidden sm:flex w-10 h-10 shrink-0 rounded-full border border-[#C9A45C]/65 bg-[#03140F]/80 text-[#F3D999] hover:bg-[#765A2B] hover:text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProducts.map((item) => {
            const saved = isWishlisted(item.id);
            return (
              <article
                key={item.id}
                className="group relative bg-[#04110D]/90 border border-[#C9A45C]/45 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#F3D999]/80 hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                {/* Top-right Gold Heart Wishlist Toggle */}
                <button
                  type="button"
                  onClick={() => handleWishlist(item)}
                  aria-label={saved ? `Remove ${item.title} from wishlist` : `Save ${item.title} to wishlist`}
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#04110D]/75 border border-[#C9A45C]/45 flex items-center justify-center text-[#F3D999] hover:bg-[#00271E] transition-colors cursor-pointer"
                >
                  <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-[#F3D999] text-[#F3D999]' : ''}`} />
                </button>

                {/* Crisp Product Studio Image */}
                <button
                  type="button"
                  onClick={() => onInspectFilter(item)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#071813] cursor-pointer"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    decoding="sync"
                    className="w-full h-full object-cover object-center contrast-[1.03] saturate-[1.05] transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </button>

                {/* Centered Luxury Typography + Add to Cart */}
                <div className="px-4 pt-4 pb-5 flex-1 flex flex-col items-center text-center justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => onInspectFilter(item)}
                      className="font-serif text-[17px] font-normal text-white hover:text-[#FFD799] transition-colors leading-snug cursor-pointer"
                    >
                      {item.title}
                    </button>
                    <p className="text-xs font-mono text-[#A5CFC1]/90 mt-1 tabular-nums">
                      {item.caratLabel}
                    </p>
                  </div>

                  <div className="mt-3.5 w-full flex flex-col items-center gap-3">
                    <p className="font-mono text-base font-bold text-white tabular-nums">
                      {formatPrice(item.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border border-[#C9A45C]/80 text-[#F3D999] hover:bg-[#765A2B] hover:border-[#765A2B] hover:text-white text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label={`Next ${heading} creations`}
          className="hidden sm:flex w-10 h-10 shrink-0 rounded-full border border-[#C9A45C]/65 bg-[#03140F]/80 text-[#F3D999] hover:bg-[#765A2B] hover:text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * MAIN SECTION: SHOP BY GEMSTONE + SHOP BY SHAPE ON EMERALD SILK BACKDROP
 * ============================================================================ */
export function ShopByGemstoneShapeSection({
  onFilterGemstone,
  onBrowseAllShapes,
}: ShopByGemstoneShapeSectionProps) {
  const [hoveredGemId, setHoveredGemId] = useState<string | null>(null);
  const [pinnedGemId, setPinnedGemId] = useState<string | null>(null);

  const [hoveredShapeId, setHoveredShapeId] = useState<string | null>(null);
  const [pinnedShapeId, setPinnedShapeId] = useState<string | null>(null);

  const activeGemId = hoveredGemId ?? pinnedGemId;
  const activeGem = GEMSTONE_CATEGORIES.find((g) => g.id === activeGemId) ?? null;

  const activeShapeId = hoveredShapeId ?? pinnedShapeId;
  const activeShape = SHAPE_CATEGORIES.find((s) => s.id === activeShapeId) ?? null;

  const handleGemClick = (id: string) => {
    setPinnedGemId((prev) => (prev === id ? null : id));
  };

  const handleShapeClick = (id: string) => {
    setPinnedShapeId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative overflow-hidden bg-[#001D15] text-white border-b border-[#0B3529]">
      {/* Flowing Deep Emerald Satin Silk Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={EMERALD_SILK_BG}
          alt=""
          referrerPolicy="no-referrer"
          decoding="sync"
          className="w-full h-full object-cover object-center opacity-90 contrast-[1.04] saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001B14]/45 via-[#001E16]/35 to-[#001812]/55" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        {/* ================================================================
         * PART 1: SHOP BY GEMSTONE (Hover to preview, Click to keep open)
         * ================================================================ */}
        <div onMouseLeave={() => setHoveredGemId(null)}>
          <div className="flex items-center justify-center gap-4 mb-9">
            <span className="w-14 sm:w-24 h-px bg-[#C9A45C]/70" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-[0.02em]">
              Shop by Gemstone
            </h2>
            <span className="w-14 sm:w-24 h-px bg-[#C9A45C]/70" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-y-7 gap-x-4">
            {GEMSTONE_CATEGORIES.map((gem) => {
              const isActive = activeGemId === gem.id;
              const isPinned = pinnedGemId === gem.id;
              return (
                <button
                  key={gem.id}
                  type="button"
                  onMouseEnter={() => setHoveredGemId(gem.id)}
                  onClick={() => handleGemClick(gem.id)}
                  aria-expanded={isActive}
                  className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD799] py-1"
                >
                  {/* Real Photorealistic Floating Gemstone Cutout */}
                  <div className="relative flex flex-col items-center">
                    <div
                      className={`h-[78px] sm:h-[86px] flex items-center justify-center transition-transform duration-200 ${
                        isActive ? '-translate-y-1.5 scale-110' : 'group-hover:-translate-y-1 group-hover:scale-105'
                      }`}
                    >
                      <img
                        src={gem.iconImage}
                        alt={gem.label}
                        referrerPolicy="no-referrer"
                        decoding="sync"
                        className="h-[72px] sm:h-[80px] w-auto max-w-[92px] object-contain contrast-[1.03] saturate-[1.05] drop-shadow-[0_12px_20px_rgba(0,0,0,0.68)]"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-3 w-12 -mt-1.5 rounded-full bg-white/15 blur-md opacity-60 group-hover:opacity-95 transition-opacity"
                    />
                  </div>

                  <span
                    className={`mt-3 text-[11px] font-mono tracking-[0.12em] uppercase transition-colors pb-1 border-b ${
                      isActive || isPinned
                        ? 'text-[#FFD799] border-[#C9A45C]'
                        : 'text-white/90 border-transparent group-hover:text-[#FFD799]'
                    }`}
                  >
                    {gem.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Expandable Gemstone Products Drawer */}
          {activeGem && (
            <ExpandableProductTray
              key={activeGem.id}
              heading={activeGem.label}
              isPinned={pinnedGemId === activeGem.id}
              products={activeGem.products}
              onUnpin={() => {
                setPinnedGemId(null);
                setHoveredGemId(null);
              }}
              onInspectFilter={(item) => onFilterGemstone(item.gemstoneFilter, item.shapeFilter)}
            />
          )}
        </div>

        {/* ================================================================
         * PART 2: SHOP BY SHAPE (Hover to preview, Click to keep open)
         * ================================================================ */}
        <div onMouseLeave={() => setHoveredShapeId(null)}>
          <div className="flex items-center justify-center gap-4 mb-9">
            <span className="w-14 sm:w-24 h-px bg-[#C9A45C]/70" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-[0.02em]">
              Shop by Shape
            </h2>
            <span className="w-14 sm:w-24 h-px bg-[#C9A45C]/70" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-y-7 gap-x-4">
            {SHAPE_CATEGORIES.map((shape) => {
              const isActive = activeShapeId === shape.id;
              const isPinned = pinnedShapeId === shape.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  onMouseEnter={() => setHoveredShapeId(shape.id)}
                  onClick={() => handleShapeClick(shape.id)}
                  aria-expanded={isActive}
                  className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD799] py-1"
                >
                  <div className="relative flex flex-col items-center">
                    <div
                      className={`h-[74px] sm:h-[82px] flex items-center justify-center transition-transform duration-200 ${
                        isActive ? '-translate-y-1.5 scale-110' : 'group-hover:-translate-y-1 group-hover:scale-105'
                      }`}
                    >
                      <img
                        src={shape.iconImage}
                        alt={`${shape.label} cut`}
                        referrerPolicy="no-referrer"
                        decoding="sync"
                        className="h-[66px] sm:h-[74px] w-auto max-w-[96px] object-contain contrast-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.68)]"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-3 w-12 -mt-1.5 rounded-full bg-white/15 blur-md opacity-55 group-hover:opacity-90 transition-opacity"
                    />
                  </div>

                  <span
                    className={`mt-3 text-[11px] font-mono tracking-[0.12em] uppercase transition-colors pb-1 border-b ${
                      isActive || isPinned
                        ? 'text-[#FFD799] border-[#C9A45C]'
                        : 'text-white/90 border-transparent group-hover:text-[#FFD799]'
                    }`}
                  >
                    {shape.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Centered Browse All Shapes CTA (Matching Reference Design) */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onBrowseAllShapes}
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#C9A45C]/70 bg-[#031610]/70 text-[#F3D999] hover:bg-[#765A2B] hover:border-[#765A2B] hover:text-white text-[11px] font-mono tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              <span>Browse All Shapes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Expandable Shape Products Drawer */}
          {activeShape && (
            <ExpandableProductTray
              key={activeShape.id}
              heading={activeShape.label}
              isPinned={pinnedShapeId === activeShape.id}
              products={activeShape.products}
              onUnpin={() => {
                setPinnedShapeId(null);
                setHoveredShapeId(null);
              }}
              onInspectFilter={(item) => onFilterGemstone(item.gemstoneFilter, item.shapeFilter)}
            />
          )}
        </div>
      </div>
    </section>
  );
}
