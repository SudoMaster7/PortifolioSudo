import Link from "next/link";
import { contact } from "@/content/site";
import type { Locale } from "@/content";

export default function Footer({
  locale,
  rights,
  built,
  sudo,
}: {
  locale: Locale;
  rights: string;
  built: string;
  sudo: string;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mono text-xs text-muted">
            © {year} Leonardo Brito · {rights}
          </p>
          <p className="mono mt-1 text-[11px] text-muted/70">{built}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={contact.sudo}
            target="_blank"
            rel="noreferrer"
            className="mono text-xs text-accent hover:underline"
          >
            {sudo}
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="mono text-xs text-muted hover:text-accent">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="mono text-xs text-muted hover:text-accent">
            LinkedIn
          </a>
          <Link href={`/${locale}`} className="mono text-xs text-muted hover:text-accent">
            {locale === "pt" ? "Início" : "Top"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
