import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Headphones, MapPin, ReceiptText, ShieldCheck } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/translation';
import { Button } from '@/shared/ui/button';
import { getAboutSections, getAboutStandards } from '../domain/about';

const sectionIcons = {
  'easy-booking': ReceiptText,
  'pickup-locations': MapPin,
  'travel-with-confidence': ShieldCheck,
};
const standardIcons = {
  price: ReceiptText,
  pickup: MapPin,
  rules: ShieldCheck,
  support: Headphones,
};
const beliefs = [
  { id: 'easygoing', label: 'about_easy_title', title: 'about_belief_easy', image: 'easygoing' },
  {
    id: 'thoughtful',
    label: 'about_confidence_title',
    title: 'about_belief_thoughtful',
    image: 'thoughtful',
  },
  {
    id: 'freedom-to-explore',
    label: 'about_freedom_title',
    title: 'about_belief_explore',
    image: 'free-to-explore',
  },
] as const;
const container = 'mx-auto max-w-default px-4 md:px-8 lg:px-10';
const heading = 'text-h2 font-bold tracking-tight lg:text-h2-desktop';

export default function AboutContent({ lang }: { lang: RouteLanguage }) {
  const t = (key: string) => getTranslation(key, lang);
  const { props: desktopHero } = getImageProps({
    src: '/images/about/fuji-banner.webp',
    alt: t('about_hero_alt'),
    width: 2200,
    height: 614,
    sizes: '100vw',
  });
  const {
    props: { alt, ...mobileHero },
  } = getImageProps({
    src: '/images/about/fuji-road.webp',
    alt: t('about_hero_alt'),
    width: 1000,
    height: 644,
    sizes: '100vw',
    fetchPriority: 'high',
    loading: 'eager',
    className: 'aspect-video w-full object-cover lg:aspect-auto lg:h-full',
  });

  return (
    <article className="bg-background text-foreground">
      <header className="relative isolate bg-brand-light lg:flex lg:min-h-100 lg:items-center">
        <div className={`${container} w-full py-8 lg:py-12`}>
          <h1 className="max-w-sm whitespace-pre-line text-h1 font-bold tracking-tight text-primary text-balance lg:max-w-xl lg:text-h1-desktop">
            {t('about_hero_title')}
          </h1>
        </div>
        <picture className="block lg:absolute lg:inset-0 lg:-z-10">
          <source
            media="(min-width: 1024px)"
            srcSet={desktopHero.srcSet ?? desktopHero.src}
            sizes={desktopHero.sizes}
          />
          <img {...mobileHero} alt={alt} />
        </picture>
      </header>

      <section aria-labelledby="about-story-title" className={`${container} py-12 lg:py-16`}>
        <div className="mx-auto max-w-reading space-y-3 text-center">
          <h2 id="about-story-title" className={heading}>
            {t('about_story_title')}
          </h2>
          <p className="text-body text-foreground-secondary">{t('about_intro')}</p>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8 lg:mt-12">
          {getAboutSections(lang).map(({ id, title, body, href }) => {
            const Icon = sectionIcons[id];
            return (
              <li key={id} id={id} className="scroll-mt-24">
                <Link
                  href={href}
                  aria-labelledby={`${id}-title`}
                  className="group flex h-full min-h-11 items-start gap-4 rounded-control px-2 py-2 focus-visible:outline-2 focus-visible:outline-ring md:flex-col md:items-center md:gap-3 md:text-center"
                >
                  <Icon className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3
                      id={`${id}-title`}
                      className="text-title font-semibold group-hover:underline"
                    >
                      {title}
                    </h3>
                    <p className="mt-1 text-body text-foreground-secondary">{body}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        id="service-standards"
        aria-labelledby="about-standards-title"
        className="mx-auto max-w-header scroll-mt-24 px-4 md:px-8 lg:px-14"
      >
        <div className="rounded-card bg-muted px-5 py-8 sm:px-8 lg:px-16 lg:py-12">
          <div className="mx-auto max-w-default">
            <div className="flex items-start justify-between gap-6">
              <div className="max-w-reading space-y-3">
                <h2 id="about-standards-title" className={heading}>
                  {t('about_standards_title')}
                </h2>
                <p className="text-body text-foreground-secondary">{t('about_standards_body')}</p>
              </div>
              <Image
                src="/images/about/road-mark.svg"
                alt=""
                width={224}
                height={65}
                className="hidden h-auto w-36 shrink-0 md:block lg:w-56"
              />
            </div>

            <div className="mt-6 grid gap-px overflow-hidden bg-border md:mt-10 md:grid-cols-2">
              {getAboutStandards(lang).map(({ id, title, body, href, label }) => {
                const Icon = standardIcons[id];
                return (
                  <div
                    key={id}
                    className="flex flex-col items-start gap-2 bg-muted py-5 md:p-6 lg:p-8"
                  >
                    <Icon className="size-8 text-primary" aria-hidden="true" />
                    <h3 className="text-h3 font-semibold">{title}</h3>
                    <p className="text-body text-foreground-secondary">{body}</p>
                    <Link
                      href={href}
                      className="mt-auto inline-flex min-h-11 items-center gap-2 text-body font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {label}
                      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-beliefs-title"
        className={`${container} py-12 text-center lg:py-20`}
      >
        <h2 id="about-beliefs-title" className={heading}>
          {t('about_beliefs_title')}
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3 lg:mt-12">
          {beliefs.map(({ id, label, title, image }) => (
            <li id={id} key={label} className="flex scroll-mt-24 flex-col items-center">
              <Image
                src={`/images/about/${image}.svg`}
                alt=""
                width={210}
                height={138}
                className="mb-3 h-auto w-36 lg:w-52"
              />
              <p className="text-body text-foreground-secondary">{t(label)}</p>
              <h3 className="mt-2 text-h3 font-semibold lg:text-h3-desktop">{t(title)}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="network"
        aria-labelledby="about-network-title"
        className="mx-auto max-w-header scroll-mt-24 px-4 pb-12 md:px-8 lg:px-14 lg:pb-14"
      >
        <div className="rounded-card bg-muted px-5 py-8 sm:px-8 lg:px-16 lg:py-10">
          <div className="mx-auto flex max-w-default flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-reading space-y-2">
              <h2 id="about-network-title" className={heading}>
                {t('brand_slogan')}
              </h2>
              <p className="text-body text-foreground-secondary">{t('about_destinations_body')}</p>
            </div>
            <Button
              asChild
              className="h-auto gap-2 self-start rounded-full whitespace-normal sm:shrink-0 sm:self-auto"
            >
              <Link href={`/${lang}/car-rental`}>
                {t('about_destinations_cta')}
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}
