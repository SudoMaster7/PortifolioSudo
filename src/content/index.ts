import { pt, projectsPt, experiencePt, educationPt } from "./pt";
import { en, projectsEn, experienceEn, educationEn } from "./en";
import type { Locale, Project } from "./site";
import { isPublishable } from "@/lib/utils";

export const locales: Locale[] = ["pt", "en"];

/**
 * Aplica a regra de publicação em TODO o projeto, não só em status/cliente:
 * item de stack, link (rótulo ou href) e parágrafo provisório somem;
 * seção que ficar sem parágrafo some inteira.
 * A ordem do array em pt.ts/en.ts é a ordem de exibição.
 */
function publishable(projects: Project[]): Project[] {
  return projects.map((p) => ({
    ...p,
    stack: p.stack.filter(isPublishable),
    links: p.links?.filter((l) => isPublishable(l.label) && isPublishable(l.href)),
    cover: isPublishable(p.cover) ? p.cover : undefined,
    sections: p.sections
      .map((sec) => ({ ...sec, body: sec.body.filter(isPublishable) }))
      .filter((sec) => isPublishable(sec.title) && sec.body.length > 0),
  }));
}

export const dictionaries = {
  pt: { t: pt, projects: publishable(projectsPt), experience: experiencePt, education: educationPt },
  en: { t: en, projects: publishable(projectsEn), experience: experienceEn, education: educationEn },
} as const;

export function getDict(locale: string) {
  return dictionaries[(locale === "en" ? "en" : "pt") as Locale];
}

export function isLocale(value: string): value is Locale {
  return value === "pt" || value === "en";
}

export function findProject(locale: string, slug: string): Project | undefined {
  return getDict(locale).projects.find((p) => p.slug === slug);
}

export function nextProject(locale: string, slug: string): Project | undefined {
  const list = getDict(locale).projects;
  const i = list.findIndex((p) => p.slug === slug);
  if (i < 0) return undefined;
  return list[(i + 1) % list.length];
}

export type { Locale, Project };
