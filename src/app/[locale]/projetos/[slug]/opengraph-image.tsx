import { findProject, getDict, locales } from "@/content";
import { brandByline } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = brandByline;
export const size = ogSize;
export const contentType = "image/png";

/** Gera no build, uma por case e idioma. */
export function generateStaticParams() {
  return locales.flatMap((locale) => getDict(locale).projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = findProject(locale, slug);
  const { t } = getDict(locale);
  return renderOg({
    kicker: `leo@sudo:~$ cat projetos/${slug}`,
    title: project?.title ?? t.meta.title,
    subtitle: project?.summary,
  });
}
