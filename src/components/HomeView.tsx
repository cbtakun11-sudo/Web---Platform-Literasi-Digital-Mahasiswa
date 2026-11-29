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
  const iconClass = 'h-5 w-5 text-blue-700 dark:text-blue-400';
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
    <div className="space-y-14 sm:space-y-20">
      <section
        aria-labelledby="beranda-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 sm:p-10 lg:p-12"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <h1
              id="beranda-heading"
              className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl [text-wrap:balance]"
            >
              {t.home.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.home.heroDescription}
            </p>
          </div>

          <div className="flex items-center lg:col-span-5">
            <IllustratedFrame
              src={heroImage.src}
              darkSrc={heroImage.darkSrc}
              alt={heroImage.alt}
              aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
              fallbackLabel={t.appTitle}
              className="rounded-2xl border border-slate-100 dark:border-transparent"
              imgClassName="object-contain p-2 sm:p-4"
            />
          </div>
        </div>

        <div className="mt-7 border-t border-slate-200/80 pt-6 dark:border-slate-800 sm:mt-10 sm:pt-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
            {t.home.aboutEyebrow}
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl [text-wrap:balance]">
            {t.home.aboutHeading}
          </h2>
          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base sm:leading-7">
            {t.home.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pilar-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
            {t.home.featuresEyebrow}
          </p>
          <h2
            id="pilar-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl [text-wrap:balance]"
          >
            {t.home.featuresHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {learningPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    {pillar.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/70">
                    <PillarIcon icon={pillar.id} />
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handlePillarClick(pillar.id)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold whitespace-nowrap text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-950/70 dark:text-blue-200 dark:hover:bg-blue-900/70"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0"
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
