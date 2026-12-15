import React, { useEffect, useState } from 'react';
import { Calendar, Check } from 'lucide-react';
import { ATELIER_IMAGE } from '../data/catalog';
import { useStore, type ConsultationDoc } from '../context/StoreContext';
import { ResilientImage } from './GemVisual';

const JEWELRY_TYPES: ConsultationDoc['jewelryType'][] = [
  'Engagement Ring',
  'Cocktail Ring',
  'Pendant Necklace',
  'Earrings',
  'Bracelet',
  'Loose Stone Sourcing',
];

const BUDGET_RANGES: ConsultationDoc['budgetRange'][] = [
  '$2,500 - $5,000',
  '$5,000 - $15,000',
  '$15,000 - $35,000',
  '$35,000+',
];

export function BespokeView() {
  const { user, profile, consultations, bookConsultation, cancelConsultation } = useStore();

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [jewelryType, setJewelryType] = useState<ConsultationDoc['jewelryType']>('Engagement Ring');
  const [gemstonePreference, setGemstonePreference] = useState('Unheated Ceylon Blue Sapphire');
  const [budgetRange, setBudgetRange] = useState<ConsultationDoc['budgetRange']>('$5,000 - $15,000');
  const [preferredDate, setPreferredDate] = useState('2026-12-20');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ConsultationDoc | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      if (!clientName) setClientName(profile.displayName || '');
      if (!clientEmail) setClientEmail(profile.email || '');
      if (!clientPhone && profile.phone) setClientPhone(profile.phone);
    } else if (user) {
      if (!clientName) setClientName(user.displayName || '');
      if (!clientEmail) setClientEmail(user.email || '');
    }
  }, [profile, user, clientName, clientEmail, clientPhone]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (clientName.trim().length < 2 || !clientEmail.includes('@') || clientPhone.trim().length < 5) {
      setFormError('Please provide your full name, valid email address, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await bookConsultation({
        clientName,
        clientEmail,
        clientPhone,
        jewelryType,
        gemstonePreference: gemstonePreference.trim() || 'Open to Gemologist Guidance',
        budgetRange,
        preferredDate,
        notes,
      });
      if (created) {
        setSubmittedRecord(created);
        setNotes('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="pb-8 border-b border-[#DEDCE2]">
        <p className="text-xs tracking-[0.14em] uppercase text-[#717975] mb-2">
          Private Commission &amp; Sourcing Studio
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#00271E]">
          Bespoke High Jewelry Consultation
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 items-start">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="aspect-[4/3] overflow-hidden bg-[#EFEDF1]">
            <ResilientImage
              src={ATELIER_IMAGE}
              alt="Bespoke jewelry sketches, sapphire pendant, and diamond ring on pale limestone"
              fallbackTitle="Gemstone Private Atelier"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#00271E]">
              One-on-One with a Graduate Gemologist
            </h2>
            <p className="text-sm text-[#717975] leading-relaxed">
              Whether you are commissioning an heirloom engagement ring, matching a pair of Mogok
              rubies, or sourcing an investment-grade unheated sapphire, our master jewelers guide
              you from CAD wax blueprint to final hand-engraving.
            </p>
            <div className="border-t border-[#DEDCE2] pt-4 space-y-2 text-xs text-[#717975]">
              <p className="text-[#00271E] font-medium">Included in every private appointment:</p>
              <p>01. Curated loose stone comparison under daylight &amp; warm light</p>
              <p>02. Custom 3D architectural rendering &amp; millimeter proportion check</p>
              <p>03. Independent GIA, AGL, or Gübelin origin certification</p>
            </div>
          </div>

          {user && consultations.length > 0 && (
            <div className="bg-white border border-[#DEDCE2] p-5 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#717975]">
                Your Requested Appointments ({consultations.length})
              </p>
              <div className="divide-y divide-[#EFEDF1]">
                {consultations.slice(0, 4).map((c) => (
                  <div key={c.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#00271E]">{c.jewelryType}</p>
                      <p className="text-xs text-[#717975] mt-0.5">
                        {c.gemstonePreference} · {c.preferredDate}
                      </p>
                      <p className="text-xs text-[#00271E] mt-1 capitalize">Status: {c.status}</p>
                    </div>
                    {c.status === 'requested' && (
                      <button
                        type="button"
                        onClick={() => void cancelConsultation(c.id)}
                        className="text-xs text-[#717975] hover:text-[#00271E] underline cursor-pointer shrink-0"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Consultation Request Form */}
        <div className="lg:col-span-7 bg-white border border-[#DEDCE2] p-6 sm:p-8">
          {submittedRecord ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-[#00271E] text-white flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-3xl text-[#00271E]">Consultation Request Received</h2>
              <p className="text-sm text-[#717975] max-w-md mx-auto leading-relaxed">
                Thank you, {submittedRecord.clientName}. Our senior gemologist will confirm your{' '}
                <strong className="text-[#00271E]">{submittedRecord.jewelryType}</strong> session
                for <span className="font-mono">{submittedRecord.preferredDate}</span> via email.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="mt-4 px-6 py-2.5 border border-[#00271E] text-xs font-medium uppercase tracking-[0.06em] hover:bg-[#00271E] hover:text-white transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl text-[#00271E]">Request Private Appointment</h2>
                <p className="text-xs text-[#717975] mt-1">
                  {user
                    ? 'Saved directly to your Gemstone client account.'
                    : 'You will be prompted to sign in with Google so your bespoke brief is stored securely.'}
                </p>
              </div>

              {formError && (
                <div className="p-3 bg-[#FFDAD6] border border-[#BA1A1A] text-xs text-[#BA1A1A]">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bespoke-name" className="block text-xs font-medium text-[#00271E] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="bespoke-name"
                    type="text"
                    required
                    maxLength={100}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Amara Siddiqui"
                    className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="bespoke-email" className="block text-xs font-medium text-[#00271E] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="bespoke-email"
                    type="email"
                    required
                    maxLength={160}
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bespoke-phone" className="block text-xs font-medium text-[#00271E] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="bespoke-phone"
                    type="tel"
                    required
                    maxLength={30}
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+1 (212) 555-0194"
                    className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="bespoke-date" className="block text-xs font-medium text-[#00271E] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="bespoke-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm font-mono focus:outline-none focus:border-[#00271E] min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bespoke-type" className="block text-xs font-medium text-[#00271E] mb-1.5">
                    Creation Type
                  </label>
                  <select
                    id="bespoke-type"
                    value={jewelryType}
                    onChange={(e) =>
                      setJewelryType(e.target.value as ConsultationDoc['jewelryType'])
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[44px]"
                  >
                    {JEWELRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="bespoke-budget" className="block text-xs font-medium text-[#00271E] mb-1.5">
                    Target Investment Range
                  </label>
                  <select
                    id="bespoke-budget"
                    value={budgetRange}
                    onChange={(e) =>
                      setBudgetRange(e.target.value as ConsultationDoc['budgetRange'])
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm font-mono focus:outline-none focus:border-[#00271E] min-h-[44px]"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bespoke-stone" className="block text-xs font-medium text-[#00271E] mb-1.5">
                  Gemstone &amp; Origin Preference
                </label>
                <input
                  id="bespoke-stone"
                  type="text"
                  maxLength={80}
                  value={gemstonePreference}
                  onChange={(e) => setGemstonePreference(e.target.value)}
                  placeholder="e.g. 2.5ct Unheated Ceylon Sapphire, Muzo Emerald, or Pigeon Blood Ruby"
                  className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[44px]"
                />
              </div>

              <div>
                <label htmlFor="bespoke-notes" className="block text-xs font-medium text-[#00271E] mb-1.5">
                  Design Inspiration &amp; Notes
                </label>
                <textarea
                  id="bespoke-notes"
                  rows={4}
                  maxLength={800}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share desired cut, metal preference, occasion timeline, or heirloom stone details..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#00271E] text-white text-xs font-medium uppercase tracking-[0.06em] hover:bg-[#143D33] transition-colors cursor-pointer min-h-[44px] disabled:opacity-50"
              >
                <Calendar className="w-4 h-4" />
                <span>{submitting ? 'Submitting Request...' : 'Confirm Private Consultation'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
