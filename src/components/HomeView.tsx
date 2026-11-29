import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Scale,
} from 'lucide-react';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getArticles } from '../data/artikel';
import { getHeroImage } from '../data/etika';
import { getGlossaryTerms } from '../data/istilah';
import type { PageId } from '../types/literacy';
import IllustratedFrame from './IllustratedFrame';

interface HomeViewProps {
  onStartQuiz: () => void;
  onNavigate: (page: PageId) => void;
  onOpenGlossary: () => void;
}

type FeatureCardId = 'artikel' | 'etika' | 'kuis' | 'istilah';

function PillarIcon({ icon }: { icon: FeatureCardId }) {
  const iconClass = 'h-4 w-4 text-blue-700 dark:text-blue-400 sm:h-5 sm:w-5';
  if (icon === 'artikel') {
    return <BookOpen className={iconClass} aria-hidden="true" />;
  }
  if (icon === 'etika') {
    return <Scale className={iconClass} aria-hidden="true" />;
  }
  if (icon === 'istilah') {
    return <BookMarked className={iconClass} aria-hidden="true" />;
  }
  return <CheckCircle2 className={iconClass} aria-hidden="true" />;
}

export default function HomeView({
  onStartQuiz,
  onNavigate,
  onOpenGlossary,
}: HomeViewProps) {
  const { language, t } = useAppPreferences();
  const articlesCount = getArticles(language).length;
  const glossaryCount = getGlossaryTerms(language).length;
  const heroImage = getHeroImage(language);

  const learningPillars: {
    id: FeatureCardId;
    step: string;
    title: string;
    description: string;
    ctaLabel: string;
  }[] = [
    {
      id: 'artikel',
      step: '01.',
      title: t.home.card1Title,
      description: t.home.card1Description,
      ctaLabel: t.home.card1Action(articlesCount),
    },
    {
      id: 'istilah',
      step: '02.',
      title: t.home.card2Title,
      description: t.home.card2Description,
      ctaLabel: t.home.card2Action(glossaryCount),
    },
    {
      id: 'etika',
      step: '03.',
      title: t.home.card3Title,
      description: t.home.card3Description,
      ctaLabel: t.home.card3Action,
    },
    {
      id: 'kuis',
      step: '04.',
      title: t.home.card4Title,
      description: t.home.card4Description,
      ctaLabel: t.home.card4Action,
    },
  ];

  const handlePillarClick = (id: FeatureCardId) => {
    if (id === 'kuis') {
      onStartQuiz();
      return;
    }
    if (id === 'istilah') {
      onOpenGlossary();
      return;
    }
    onNavigate(id);
  };

  return (
    <div className="space-y-10 sm:space-y-16 lg:space-y-20">
      <section
        aria-labelledby="beranda-heading"
        className="rounded-3xl border border-slate-200 bg-white p-4 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 sm:p-10 lg:p-12"
      >
        {/* Tata letak 2 kolom (teks di kiri, ilustrasi di kanan) konsisten di semua perangkat & tema */}
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center gap-3 sm:grid-cols-12 sm:gap-8 lg:gap-12">
          <div className="flex min-w-0 flex-col justify-center sm:col-span-7">
            <h1
              id="beranda-heading"
              className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 dark:text-white sm:text-4xl sm:leading-tight lg:text-5xl [text-wrap:balance]"
            >
              {t.home.heroTitle}
            </h1>

            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:max-w-xl sm:text-base lg:text-lg">
              {t.home.heroDescription}
            </p>
          </div>

          <div className="flex min-w-0 items-center justify-center sm:col-span-5">
            <IllustratedFrame
              src={heroImage.src}
              darkSrc={heroImage.darkSrc}
              alt={heroImage.alt}
              aspectClass="aspect-square sm:aspect-[4/3] lg:h-full lg:aspect-auto"
              fallbackLabel={t.appTitle}
              className="border-0 bg-transparent dark:bg-transparent"
              imgClassName="object-contain p-0 sm:p-2"
            />
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-slate-800 sm:mt-10 sm:pt-8">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 sm:text-sm">
            {t.home.aboutEyebrow}
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:mt-1.5 sm:text-2xl [text-wrap:balance]">
            {t.home.aboutHeading}
          </h2>
          <div className="mt-3 space-y-3.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-4 sm:space-y-4 sm:text-base sm:leading-7">
            {t.home.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="indent-6 sm:indent-8">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pilar-heading" className="space-y-4 sm:space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 sm:text-sm">
            {t.home.featuresEyebrow}
          </p>
          <h2
            id="pilar-heading"
            className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:mt-2 sm:text-3xl [text-wrap:balance]"
          >
            {t.home.featuresHeading}
          </h2>
        </div>

        {/* Grid 2 kolom konsisten di seluruh ukuran layar (mobile, tablet, laptop, PC) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {learningPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400 sm:text-sm">
                    {pillar.step}
                  </span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/70 sm:h-10 sm:w-10 sm:rounded-xl">
                    <PillarIcon icon={pillar.id} />
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-bold leading-snug text-slate-900 dark:text-white sm:mt-5 sm:text-xl">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-base">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800 sm:mt-6 sm:pt-5">
                <button
                  type="button"
                  onClick={() => handlePillarClick(pillar.id)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-2.5 py-2 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-950/70 dark:text-blue-200 dark:hover:bg-blue-900/70 sm:min-h-[48px] sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                >
                  <span className="truncate">{pillar.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
