import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalPage } from '@/components/legal-page';
import { getDictionary, isAppLocale, type AppLocale } from '@/locales';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return {};
  return buildPageMetadata(locale, 'deleteAccount');
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const t = getDictionary(locale);
  const jsonLd = buildJsonLd(locale, 'deleteAccount');
  const page = t.legal.deleteAccount;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalPage
        title={t.deleteAccount}
        phase={t.legal.phase}
        meta={page.meta}
        intro={page.intro}
        cta={{
          href: 'mailto:info@clox.com.au?subject=Delete%20my%20CLOX%20data',
          label: page.cta,
        }}
        sections={page.sections}
      />
    </>
  );
}
