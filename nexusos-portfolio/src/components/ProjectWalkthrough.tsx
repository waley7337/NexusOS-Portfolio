import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { walkthroughs, type WalkthroughProject } from "~/data/walkthroughs";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { l10n, PORTFOLIO_LANGUAGES, type L10n } from "~/i18n/l10n";

const title = l10n("Technical walkthrough", "Technischer Rundgang", "Visite technique");
const chaptersLabel = l10n("Chapters", "Kapitel", "Chapitres");
const labels = { en: "English", de: "Deutsch", fr: "Français" };
const descriptions: Record<WalkthroughProject, L10n<string>> = {
  dispomonster: l10n(
    "Architecture, the availability engine, recurring absences, non-blocking reversible migrations and the release pipeline, with verified results. Screens from a local demo with sample data.",
    "Architektur, Verfügbarkeitslogik, wiederkehrende Abwesenheiten, nicht blockierende, umkehrbare Migrationen und die Release-Pipeline, mit belegten Ergebnissen. Ansichten aus einer lokalen Demo mit Beispieldaten.",
    "Architecture, moteur de disponibilité, absences récurrentes, migrations non bloquantes et réversibles, chaîne de mise en production, avec résultats vérifiés. Écrans issus d’une démo locale avec données d’exemple.",
  ),
  nexusos: l10n(
    "Session security, tenant isolation, the security and system architecture, and the product modules built on top. Workspace views use demo data.",
    "Sitzungssicherheit, Mandantentrennung, Sicherheits- und Systemarchitektur und die darauf aufbauenden Produktmodule. Der Arbeitsbereich zeigt Demodaten.",
    "Sécurité des sessions, isolation des locataires, architecture de sécurité et du système, et les modules produit construits par-dessus. Données de démonstration.",
  ),
  "ghost-protocol": l10n(
    "Token handling, API-only database access, mission design, sync behaviour, architecture and the honest release status. Screens from earlier captures.",
    "Token-Verwaltung, Datenbankzugriff nur über die API, Missionsdesign, Synchronisierung, Architektur und der ehrliche Release-Status. Ansichten aus früheren Aufnahmen.",
    "Gestion des jetons, accès à la base uniquement via l’API, conception des missions, synchronisation, architecture et état de livraison sans fard. Écrans issus de captures antérieures.",
  ),
};

function clock(seconds: number) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function ProjectWalkthrough({ project }: { project: WalkthroughProject }) {
  const t = usePick();
  const { language } = usePortfolioLanguage();
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(-1);
  const headingId = `${project}-walkthrough`;
  const dir = `/videos/${project}`;
  const { chapters } = walkthroughs[project];

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const onTime = () => {
      let index = -1;
      chapters.forEach((chapter, i) => {
        if (el.currentTime + 0.05 >= chapter.start) index = i;
      });
      setActive(index);
    };
    el.addEventListener("timeupdate", onTime);
    return () => el.removeEventListener("timeupdate", onTime);
  }, [chapters]);

  // Keep the visible caption track in step with the page language.
  useEffect(() => {
    const el = video.current;
    if (!el?.textTracks) return;
    for (const track of Array.from(el.textTracks)) {
      if (track.kind === "captions") track.mode = track.language === language ? "showing" : "disabled";
    }
  }, [language]);

  const seek = (start: number) => {
    const el = video.current;
    if (!el) return;
    el.currentTime = start;
    void el.play?.()?.catch?.(() => undefined);
  };

  return (
    <Card className="space-y-4 overflow-hidden p-5 sm:p-6" data-testid={`${project}-walkthrough-card`}>
      <div className="space-y-1.5">
        <h3 id={headingId} className="text-h3">{t(title)}</h3>
        <p id={`${headingId}-description`} className="text-small text-muted-foreground">{t(descriptions[project])}</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <video
          ref={video}
          className="aspect-video w-full rounded-plane bg-black"
          width={1920}
          height={1080}
          controls
          playsInline
          preload="none"
          poster={`${dir}/poster.jpg`}
          aria-labelledby={headingId}
          aria-describedby={`${headingId}-description`}
        >
          <source src={`${dir}/walkthrough.mp4`} type="video/mp4" />
          {PORTFOLIO_LANGUAGES.map((locale) => (
            <track
              key={locale}
              kind="captions"
              src={`${dir}/${locale}.vtt`}
              srcLang={locale}
              label={labels[locale]}
              default={locale === language}
            />
          ))}
          <track kind="chapters" src={`${dir}/chapters.${language}.vtt`} srcLang={language} label={t(chaptersLabel)} />
        </video>
        <nav aria-label={`${t(chaptersLabel)}: ${t(title)}`} className="chapter-list min-w-0">
          <p className="text-machine mb-2">{t(chaptersLabel)}</p>
          <ol className="space-y-1">
            {chapters.map((chapter, index) => (
              <li key={chapter.start}>
                <button
                  type="button"
                  onClick={() => seek(chapter.start)}
                  aria-current={index === active ? "true" : undefined}
                  className="focus-ring flex w-full items-baseline gap-3 rounded-control px-2 py-1.5 text-left text-small text-muted-foreground hover:bg-surface-1 hover:text-foreground"
                >
                  <span className="text-machine w-10 shrink-0">{clock(chapter.start)}</span>
                  <span className="min-w-0">{chapter.title[language]}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </Card>
  );
}
