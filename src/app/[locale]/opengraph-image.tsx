import { getDict, locales } from "@/content";
import { brandByline } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = brandByline;
export const size = ogSize;
export const contentType = "image/png";

/** Gera no build, uma por idioma. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { t } = getDict(locale);
  return renderOg({ kicker: t.hero.prompt, title: t.meta.title, subtitle: t.hero.subtitle });
}
