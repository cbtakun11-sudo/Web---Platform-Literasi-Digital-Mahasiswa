import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import {
  getCitizenDuties,
  getCitizenRights,
  getEthicsImage,
  getPancasilaPrinciples,
} from '../data/etika';
import IllustratedFrame from './IllustratedFrame';

const SMOOTH_EASE = [0.38, 0, 0.22, 1] as const;

export default function EthicsView() {
  const { language, t } = useAppPreferences();
  const [selectedSilaIndex, setSelectedSilaIndex] = useState(0);
  const [travelDistance, setTravelDistance] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  const principles = getPancasilaPrinciples(language);
  const citizenRights = getCitizenRights(language);
  const citizenDuties = getCitizenDuties(language);
  const ethicsImage = getEthicsImage(language);
  const currentSila = principles[selectedSilaIndex];

  const handleSelectSila = (nextIndex: number) => {
    if (nextIndex === selectedSilaIndex) return;
    setTravelDistance(Math.abs(nextIndex - selectedSilaIndex));
    setSelectedSilaIndex(nextIndex);
  };

  const slideDuration = prefersReducedMotion
    ? 0.01
    : Math.min(0.68, 0.38 + travelDistance * 0.07);

  const slideTransition = {
    duration: slideDuration,
    ease: SMOOTH_EASE,
  };

  return (
    <div className="space-y-14">
      <section
        aria-labelledby="etika-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              {t.ethics.eyebrow}
            </p>
            <h1
              id="etika-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
            >
              {t.ethics.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.ethics.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <IllustratedFrame
              src={ethicsImage.src}
              alt={ethicsImage.alt}
              aspectClass="aspect-[16/9]"
              fallbackLabel={t.ethics.heading}
              className="rounded-2xl border border-slate-100 dark:border-transparent"
              imgClassName="object-contain p-2"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="pancasila-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
            {language === 'en'
              ? 'Five Core Values in Digital Spaces'
              : 'Lima Nilai Dasar di Ruang Digital'}
          </p>
          <h2
            id="pancasila-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            {language === 'en'
              ? 'Connecting Pancasila to Digital Ethics'
              : 'Keterkaitan Pancasila dengan Etika Digital'}
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            {language === 'en'
              ? 'Choose a principle below to see how its values guide everyday student life online.'
              : 'Pilih salah satu sila di bawah untuk melihat penerapan nilainya dalam kehidupan digital mahasiswa sehari-hari.'}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div
            role="tablist"
            aria-label={t.ethics.selectPrincipleAria}
            className="relative grid grid-cols-5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800 sm:p-1.5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 overflow-hidden rounded-xl sm:inset-1.5"
            >
              <motion.div
                data-testid="pancasila-tab-indicator"
                initial={false}
                animate={{ x: `${selectedSilaIndex * 100}%` }}
                transition={slideTransition}
                className="h-full w-1/5 rounded-xl bg-blue-700 shadow-sm will-change-transform dark:bg-blue-600"
              />
            </div>

            {principles.map((item, idx) => {
              const isSelected = idx === selectedSilaIndex;
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`sila-panel-${item.number}`}
                  id={`sila-tab-${item.number}`}
                  onClick={() => handleSelectSila(idx)}
                  className={`relative z-10 min-h-[46px] min-w-0 touch-manipulation rounded-xl px-1 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[48px] sm:px-4 sm:py-2.5 sm:text-sm ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-700 hover:text-blue-800 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">
                    {language === 'en' ? `P${item.number}` : item.shortLabel}
                  </span>
                  <span className="hidden sm:inline">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`sila-panel-${currentSila.number}`}
            aria-labelledby={`sila-tab-${currentSila.number}`}
            className="mt-6 space-y-5 sm:mt-7 sm:space-y-6"
          >
            <div className="overflow-hidden">
              <motion.div
                data-testid="pancasila-carousel-track"
                initial={false}
                animate={{ x: `-${selectedSilaIndex * 100}%` }}
                transition={slideTransition}
                className="flex will-change-transform"
              >
                {principles.map((sila, idx) => {
                  const isActive = idx === selectedSilaIndex;
                  return (
                    <motion.div
                      key={sila.number}
                      aria-hidden={!isActive}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0.4 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.35,
                        ease: 'easeOut',
                      }}
                      className="w-full shrink-0 space-y-5 px-0.5 sm:space-y-6"
                    >
                      <div>
                        <p className="text-sm font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                          {language === 'en'
                            ? `Principle ${sila.number} of 5`
                            : `Sila ke-${sila.number} dari 5`}
                        </p>
                        <h3 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                          {sila.silaTitle}
                        </h3>
                        <p className="mt-2 text-base font-medium text-blue-800 dark:text-blue-300 sm:text-lg">
                          {sila.digitalValue}
                        </p>
                      </div>

                      <p className="max-w-3xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
                        {sila.explanation}
                      </p>

                      <div className="rounded-2xl bg-blue-50/70 p-4 dark:bg-blue-950/50 sm:p-6">
                        <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                          {sila.applicationLabel}
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-slate-800 dark:text-slate-200">
                          {sila.applicationText}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="hak-kewajiban-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
            {language === 'en'
              ? 'Balancing Digital Citizenship'
              : 'Keseimbangan Peran Warga Negara'}
          </p>
          <h2
            id="hak-kewajiban-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            {language === 'en'
              ? 'Citizen Rights and Duties in Digital Spaces'
              : 'Hak dan Kewajiban Warga Negara di Ruang Digital'}
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            {language === 'en'
              ? 'Freedom to access information and express ideas online always goes hand in hand with responsibility toward fellow citizens.'
              : 'Kebebasan mengakses informasi dan berpendapat di dunia maya selalu berjalan beriringan dengan tanggung jawab terhadap sesama warga negara.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              {language === 'en' ? 'Part A' : 'Bagian A'}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {t.ethics.rightsTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {t.ethics.rightsSubtitle}
            </p>

            <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
              {citizenRights.map((item) => (
                <div key={item.id} className="py-5 first:pt-2 last:pb-0">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    <span className="mr-2 text-blue-700 tabular-nums dark:text-blue-400">
                      {item.number}
                    </span>
                    {item.title}
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-blue-900 dark:text-blue-300">
                    <span className="font-semibold">
                      {item.scenarioLabel}:{' '}
                    </span>
                    {item.scenarioText}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              {language === 'en' ? 'Part B' : 'Bagian B'}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {t.ethics.dutiesTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {t.ethics.dutiesSubtitle}
            </p>

            <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
              {citizenDuties.map((item) => (
                <div key={item.id} className="py-5 first:pt-2 last:pb-0">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    <span className="mr-2 text-blue-700 tabular-nums dark:text-blue-400">
                      {item.number}
                    </span>
                    {item.title}
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-blue-900 dark:text-blue-300">
                    <span className="font-semibold">
                      {item.scenarioLabel}:{' '}
                    </span>
                    {item.scenarioText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
