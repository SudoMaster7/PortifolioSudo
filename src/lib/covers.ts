// Só para Server Components: usa o sistema de arquivos no build.
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Project } from "@/content/site";

/**
 * Devolve o caminho da capa só se o arquivo existir em /public.
 * Assim um `cover` apontando para imagem ainda não enviada não quebra o card.
 */
export function coverOf(project: Project): string | null {
  if (!project.cover?.startsWith("/")) return null;
  return existsSync(join(process.cwd(), "public", project.cover)) ? project.cover : null;
}
