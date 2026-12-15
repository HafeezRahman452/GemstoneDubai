import React from 'react';
import { BrandEmblem, type ActivePage } from './Navbar';

export function Footer({ onNavigate }: { onNavigate: (page: ActivePage) => void }) {
  return (
    <footer className="bg-white border-t border-[#DEDCE2] mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="inline-flex items-center gap-2.5 mb-3">
            <BrandEmblem size={20} />
            <p className="font-serif text-2xl font-medium tracking-[0.05em] text-[#00271E]">
              Gemstone
            </p>
          </div>
          <p className="text-xs text-[#717975] leading-relaxed max-w-[30ch]">
            Colour, Composed for Eternity. Certified natural colored gemstones, bespoke ring
            atelier, and private high jewelry sourcing.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#00271E] mb-3">
            Explore Vault
          </p>
          <ul className="space-y-2 text-xs text-[#717975]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('gemstones')}
                className="hover:text-[#00271E] cursor-pointer"
              >
                Certified Loose Gemstones
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('builder')}
                className="hover:text-[#00271E] cursor-pointer"
              >
                Make Your Own Ring
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('jewelry')}
                className="hover:text-[#00271E] cursor-pointer"
              >
                High Jewelry &amp; Bridal
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#00271E] mb-3">
            Client Services
          </p>
          <ul className="space-y-2 text-xs text-[#717975]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('bespoke')}
                className="hover:text-[#00271E] cursor-pointer"
              >
                Private Gemologist Consultation
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('account')}
                className="hover:text-[#00271E] cursor-pointer"
              >
                Saved Designs &amp; Order Tracking
              </button>
            </li>
            <li>GIA, AGL &amp; Gübelin Certification</li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#00271E] mb-3">
            Atelier Assurance
          </p>
          <p className="text-xs text-[#717975] leading-relaxed">
            Every creation ships with full transit insurance, laboratory origin report, and
            complimentary 30-day evaluation and resizing.
          </p>
        </div>
      </div>

      <div className="border-t border-[#DEDCE2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#717975]">
          <p>© {new Date().getFullYear()} Gemstone Atelier. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#765A2B]">
            Ethically Sourced · Natural Gemstones · Custom Crafted
          </p>
        </div>
      </div>
    </footer>
  );
}
