import { useState } from 'react';
import { ArrowLeft, Search, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEMO_FACILITIES, DEMO_AREAS, FACILITY_CATEGORIES } from '../data/demoFacilities';
import FacilityCard from './FacilityCard';

export default function FindHelp({ onBack }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('all');
  const [category, setCategory] = useState('all');
  const [selectedFacility, setSelectedFacility] = useState(null);

  const filtered = DEMO_FACILITIES.filter((item) => {
    const matchesArea = area === 'all' || item.area === area;
    const matchesCat = category === 'all' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.shortDescription.toLowerCase().includes(q) ||
      item.fictionalLocation.toLowerCase().includes(q);
    return matchesArea && matchesCat && matchesQuery;
  });

  if (selectedFacility) {
    return (
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => setSelectedFacility(null)}
          className="min-h-12 px-3 -ml-3 rounded-xl hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>

        <article className="bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-5 space-y-4">
          <div className="p-3 rounded-xl bg-[#FEF3C7] text-[#1F2937] text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
            <span>{t('app.notRealService')}</span>
          </div>

          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F3EFE8] text-[#1B4332]">
              {t(`findHelp.categories.${selectedFacility.category}`)}
            </span>
            <h1 className="text-xl font-bold text-[#1F2937] mt-2">{selectedFacility.name}</h1>
            <p className="text-sm text-[#4B5563] mt-1">{selectedFacility.fictionalLocation}</p>
          </div>

          <p className="text-sm text-[#374151] leading-relaxed">{selectedFacility.shortDescription}</p>

          <div>
            <h2 className="text-sm font-bold text-[#1F2937] mb-1.5">
              {t('findHelp.servicesHeading')}
            </h2>
            <ul className="list-disc list-inside text-sm text-[#374151] space-y-1">
              {selectedFacility.services.map((srv) => (
                <li key={srv}>{srv}</li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wide text-[#4B5563]">
              {t('findHelp.contactHeading')}
            </h2>
            <p className="text-sm font-mono text-[#1F2937]">{selectedFacility.demoContact}</p>
            <p className="text-xs text-[#6B7280] pt-1">{t('findHelp.noCallWarning')}</p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 px-3 -ml-3 rounded-xl hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h1 className="text-2xl font-bold text-[#1B4332]">{t('findHelp.title')}</h1>
      </header>

      <div
        role="note"
        className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#D97706]/40 text-xs font-semibold text-[#1F2937] flex items-start gap-2.5 leading-relaxed"
      >
        <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t('findHelp.demoBanner')}</span>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#E5E0D5] rounded-2xl p-4 space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="facility-search" className="sr-only">
            {t('app.search')}
          </label>
          <input
            id="facility-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('findHelp.searchPlaceholder')}
            className="w-full min-h-12 pl-10 pr-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="facility-area" className="block text-xs font-semibold text-[#374151] mb-1">
              {t('findHelp.areaLabel')}
            </label>
            <select
              id="facility-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm"
            >
              {DEMO_AREAS.map((a) => (
                <option key={a.id} value={a.id}>
                  {t(a.labelKey)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="facility-cat" className="block text-xs font-semibold text-[#374151] mb-1">
              {t('findHelp.categoryLabel')}
            </label>
            <select
              id="facility-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm"
            >
              {FACILITY_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {t(c.labelKey)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Illustrative Fictional Map */}
      <section className="bg-white border border-[#E5E0D5] rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#1F2937]">{t('findHelp.mapTitle')}</h2>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#1F2937]">
            {t('app.demoBadge')}
          </span>
        </div>
        <div className="rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] overflow-hidden">
          <svg
            viewBox="0 0 100 90"
            className="w-full h-44"
            role="img"
            aria-label={t('findHelp.mapTitle')}
          >
            <rect width="100" height="90" fill="#F3EFE8" />
            <path d="M 10 20 Q 50 15 90 35" stroke="#D1C9BA" strokeWidth="1.5" fill="none" />
            <path d="M 20 75 Q 55 50 80 15" stroke="#D1C9BA" strokeWidth="1.5" fill="none" />
            <text x="5" y="10" fontSize="4.2" fontWeight="700" fill="#B45309">
              DEMO DATA – NOT REAL LOCATIONS
            </text>
            {filtered.map((fac, idx) => (
              <g
                key={fac.id}
                onClick={() => setSelectedFacility(fac)}
                className="cursor-pointer"
              >
                <circle
                  cx={fac.mapCoords.x}
                  cy={fac.mapCoords.y}
                  r="4.5"
                  fill="#1B4332"
                  stroke="#FAF8F5"
                  strokeWidth="1.2"
                />
                <text
                  x={fac.mapCoords.x}
                  y={fac.mapCoords.y + 1.4}
                  textAnchor="middle"
                  fontSize="3.8"
                  fontWeight="700"
                  fill="#FAF8F5"
                >
                  {idx + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <p className="text-xs text-[#6B7280]">{t('findHelp.mapCaption')}</p>
      </section>

      {/* Results List */}
      <section className="space-y-3">
        {filtered.length === 0 ? (
          <p className="text-sm text-[#4B5563] bg-white border border-[#E5E0D5] rounded-2xl p-4">
            {t('findHelp.noResults')}
          </p>
        ) : (
          filtered.map((facility) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              onSelect={setSelectedFacility}
            />
          ))
        )}
      </section>
    </div>
  );
}
