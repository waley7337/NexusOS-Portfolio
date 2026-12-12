import { ArrowDown, ArrowRight, Lock, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Row, RowGroup } from "@/components/ui/structure";
import { CaseStudyGlance } from "~/components/CaseStudyGlance";
import { ProjectOverviewBand } from "~/components/ProjectOverviewBand";
import { ProjectProgress } from "~/components/ProjectProgress";
import { ProjectScreenshots } from "~/components/ProjectScreenshots";
import { ProjectWalkthrough } from "~/components/ProjectWalkthrough";
import { ProjectWorkflowSteps } from "~/components/ProjectWorkflowSteps";
import type { Asset } from "~/data/assets";
import { dispomonster } from "~/data/dispomonster";
import { architectureSlides, diagramStatusLabels, dispoGlance, engineering } from "~/data/dispomonsterEngineering";
import { dispoChecklists } from "~/data/dispomonsterProgress";
import { DISPOMONSTER_MEDIA_APPROVED } from "~/data/mediaApproval";
import { hero } from "~/data/positioning";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { l10n, type L10n } from "~/i18n/l10n";
import { sectionTitle } from "~/sections/registry";
import { ArchitectureCarousel, type ArchitectureDiagram } from "~/sections/ArchitectureCarousel";
import { CaseStudyPreviews } from "~/sections/LibrarySection";
import { Section } from "~/sections/Section";

/** Built on demand so the public build never contains the screenshot paths. */
const caseStudyShots = () => dispomonster.screenshots.map((shot): Asset => ({
  id: shot.id,
  title: shot.title,
  description: shot.caption,
  kind: "image",
  status: "published",
  src: `/images/dispomonster/${shot.id}.jpg`,
  meta: l10n("2× app capture · sample data", "2× App-Aufnahme · Beispieldaten", "Capture à 2× · données d’exemple"),
}));

const diagramMeta = l10n("Diagram · PNG · 2560 × 1440", "Diagramm · PNG · 2560 × 1440", "Schéma · PNG · 2560 × 1440");
const diagramControl = l10n(
  "DispoMonster architecture diagram",
  "DispoMonster-Architekturdiagramm",
  "schéma d’architecture DispoMonster",
);

/**
 * Built on demand, so the public build (media not approved) never contains
 * the diagram paths: the only caller sits behind DISPOMONSTER_MEDIA_APPROVED.
 * Every slide uses the original PNG; there is no downscaled preview.
 */
function dispomonsterDiagrams(t: ReturnType<typeof usePick>): ArchitectureDiagram[] {
  return architectureSlides.map((slide) => ({
    asset: {
      id: `dispomonster-${slide.id}`,
      title: slide.title,
      description: engineering.galleryNote,
      kind: "image",
      status: "published",
      src: `/images/dispomonster/architecture/${slide.id}.png`,
      meta: diagramMeta,
    },
    label: t(slide.label),
    copy: t(slide.description),
    status: { tone: slide.status, label: t(diagramStatusLabels[slide.status]) },
  }));
}

/** Same carousel as NexusOS and Ghost Protocol, in DispoMonster lime on charcoal. */
export function DispomonsterArchitectureCarousel() {
  const t = usePick();
  return (
    <div data-testid="dispomonster-architecture-carousel">
      <ArchitectureCarousel
        diagrams={dispomonsterDiagrams(t)}
        controlLabel={t(diagramControl)}
        className="dispo-carousel"
        indicators
        zoomControls
      />
    </div>
  );
}

const engineeringDocument: Asset = {
  id: "dispomonster-engineering-case-study",
  title: l10n("DispoMonster — Engineering Case Study", "DispoMonster — Technische Fallstudie", "DispoMonster — Étude de cas d’ingénierie"),
  description: l10n(
    "Five pages: system and security architecture (implemented and proposed, labelled separately), availability engine, migration strategy and release evidence.",
    "Fünf Seiten: System- und Sicherheitsarchitektur (umgesetzt und vorgeschlagen, getrennt gekennzeichnet), Verfügbarkeitslogik, Migrationsstrategie und Release-Nachweise.",
    "Cinq pages : architecture système et sécurité (en place et proposée, distinguées), moteur de disponibilité, stratégie de migration et preuves de mise en production.",
  ),
  kind: "pdf",
  status: "published",
  src: "/documents/dispomonster/dispomonster-engineering-case-study.pdf",
  preview: "/documents/dispomonster/dispomonster-engineering-case-study.preview.webp",
  meta: l10n("PDF · 5 pages · December 2026", "PDF · 5 Seiten · Dezember 2026", "PDF · 5 pages · décembre 2026"),
};

const checklistLabel = l10n("Acceptance criteria", "Abnahmekriterien", "Critères d’acceptation");
const verified = l10n("Verified", "Verifiziert", "Vérifié");
const open = l10n("Open", "Offen", "Ouvert");
const confidential = {
  title: l10n("Screens, diagrams and walkthrough on request", "Screenshots, Diagramme und Rundgang auf Anfrage", "Écrans, schémas et visite sur demande"),
  body: l10n(
    "DispoMonster is confidential project work at Applify GmbH. Screenshots, diagrams and the walkthrough video are published only after approval; I can walk you through them in a call.",
    "DispoMonster ist ein vertrauliches Projekt bei der Applify GmbH. Screenshots, Diagramme und der Rundgang werden erst nach Freigabe veröffentlicht; in einem Gespräch zeige ich sie Ihnen gern.",
    "DispoMonster est un projet confidentiel mené chez Applify GmbH. Captures, schémas et vidéo ne sont publiés qu’après accord ; je peux vous les présenter lors d’un échange.",
  ),
};
const discuss = l10n("Discuss a similar system", "Ähnliches System besprechen", "Parler d’un système similaire");
const readDecisions = l10n("Read the engineering decisions", "Technische Entscheidungen lesen", "Lire les décisions d’ingénierie");

function ConfidentialMedia() {
  const t = usePick();
  return (
    <Card className="flex items-start gap-3 p-5 sm:p-6" data-testid="dispomonster-media-withheld">
      <Lock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div className="space-y-1.5">
        <h3 className="text-h4">{t(confidential.title)}</h3>
        <p className="text-small leading-relaxed text-muted-foreground">{t(confidential.body)}</p>
      </div>
    </Card>
  );
}

function WorkstreamProgress() {
  const t = usePick();
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {([["recurrence", dispoChecklists.recurrence], ["release", dispoChecklists.release]] as const).map(([id, checks]) => (
        <Card key={id} className="space-y-3 p-5">
          <ProjectProgress id={`dispomonster-${id}`} />
          <details className="border-t border-line-soft pt-3">
            <summary className="focus-ring cursor-pointer text-small">{t(checklistLabel)}</summary>
            <ul className="mt-3 space-y-2">
              {checks.map((check) => (
                <li key={check.label.en} className="flex flex-wrap justify-between gap-2 text-small">
                  <span>{t(check.label)}</span>
                  <span className={check.verified ? "text-success" : "text-warning"}>{t(check.verified ? verified : open)}</span>
                </li>
              ))}
            </ul>
          </details>
        </Card>
      ))}
    </div>
  );
}

function FlowDiagram({ title, steps, pendingLast = false }: { title: L10n<string>; steps: L10n<string>[]; pendingLast?: boolean }) {
  const t = usePick();
  return (
    <Card className="space-y-4 p-5 sm:p-6">
      <h3 className="text-h3">{t(title)}</h3>
      <ol className="grid gap-3 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.en} className="relative flex min-w-0 flex-col gap-2 rounded-plane border border-line-soft bg-surface-1 p-4">
            <p className="text-machine text-primary">{String(index + 1).padStart(2, "0")}</p>
            <p className="min-w-0 pr-2 text-sm text-foreground">{t(step)}</p>
            {pendingLast && index === steps.length - 1 && <Badge variant="warning">{t(engineering.pending)}</Badge>}
            {index < steps.length - 1 && (
              <>
                <ArrowRight aria-hidden="true" className="absolute -right-3.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-primary lg:block" />
                <ArrowDown aria-hidden="true" className="absolute -bottom-3.5 left-1/2 z-10 h-4 w-4 -translate-x-1/2 text-primary lg:hidden" />
              </>
            )}
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function DispomonsterSection() {
  const t = usePick();
  const { language } = usePortfolioLanguage();
  return (
    <Section id="dispomonster" title={sectionTitle("dispomonster", language)} subtitle={t(engineering.subtitle)}>
      <Card className="p-5 sm:p-6" data-layout="horizontal" data-testid="dispomonster-project-card">
        <ProjectOverviewBand id="dispomonster" actions={
          <>
            <a className={buttonVariants({ variant: "primary", size: "sm" })} href="#dispomonster-engineering">
              {t(readDecisions)}
            </a>
            <a className={buttonVariants({ variant: "outline", size: "sm" })} href="#contact">
              <Mail aria-hidden="true" />
              {t(discuss)}
            </a>
          </>
        }>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-h2">DispoMonster</h3>
            <Badge variant="info">{t(engineering.status)}</Badge>
          </div>
          <p className="text-body text-foreground">{t(hero.current)}</p>
          <p className="text-body text-muted-foreground">{t(engineering.summary)}</p>
          <p className="text-machine">{engineering.stack.join("  ·  ")}</p>
        </ProjectOverviewBand>
      </Card>
      <CaseStudyGlance glance={dispoGlance} project="dispomonster" />
      <WorkstreamProgress />
      {DISPOMONSTER_MEDIA_APPROVED ? (
        <>
          <ProjectWalkthrough project="dispomonster" />
          <ProjectScreenshots shots={caseStudyShots()} note={dispomonster.sampleNote} detailed />
        </>
      ) : (
        <ConfidentialMedia />
      )}
    </Section>
  );
}

export function DispomonsterEngineeringSection() {
  const t = usePick();
  const { language } = usePortfolioLanguage();
  const labels = engineering.labels;
  return (
    <Section id="dispomonster-engineering" title={sectionTitle("dispomonster-engineering", language)} subtitle={t(engineering.areasIntro)}>
      <ProjectWorkflowSteps steps={engineering.areas.map((area, index) => ({
        index: String(index + 1).padStart(2, "0"),
        title: t(area.title),
        body: t(area.challenge),
        details: (
          <RowGroup>
            <Row register={t(labels.decision)}><p className="text-small leading-relaxed text-muted-foreground">{t(area.decision)}</p></Row>
            <Row register={t(labels.implementation)}><p className="text-small leading-relaxed text-muted-foreground">{t(area.implementation)}</p></Row>
            <Row register={t(labels.verification)}><p className="text-small leading-relaxed text-muted-foreground">{t(area.verification)}</p></Row>
            <Row register={t(labels.value)}><p className="text-small font-medium leading-relaxed text-foreground">{t(area.value)}</p></Row>
          </RowGroup>
        ),
      }))} />
    </Section>
  );
}

export function DispomonsterArchitectureSection() {
  const t = usePick();
  const { language } = usePortfolioLanguage();
  return (
    <Section id="dispomonster-architecture" title={sectionTitle("dispomonster-architecture", language)} subtitle={t(engineering.architectureIntro)}>
      <FlowDiagram title={engineering.scheduleDiagram} steps={engineering.scheduling} />
      <FlowDiagram title={engineering.migrationDiagram} steps={engineering.migration} />
      <FlowDiagram title={engineering.releaseDiagram} steps={engineering.release} />
      <div className="grid gap-3 lg:grid-cols-2" data-testid="dispomonster-security-architecture">
        <Card className="space-y-3 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-h4">{t(engineering.securityImplementedTitle)}</h3>
            <Badge variant="success">{t(verified)}</Badge>
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-small text-muted-foreground">
            {engineering.securityImplemented.map((item) => <li key={item.en}>{t(item)}</li>)}
          </ul>
        </Card>
        <Card className="space-y-3 border-dashed p-5 sm:p-6" data-proposed="true">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-h4">{t(engineering.securityProposedTitle)}</h3>
            <Badge variant="warning">{t(engineering.pending)}</Badge>
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-small text-muted-foreground">
            {engineering.securityProposed.map((item) => <li key={item.en}>{t(item)}</li>)}
          </ul>
        </Card>
      </div>
      {DISPOMONSTER_MEDIA_APPROVED && (
        <>
          <DispomonsterArchitectureCarousel />
          <CaseStudyPreviews assets={[engineeringDocument]} testId="dispomonster-documents" />
        </>
      )}
      <Card className="space-y-3 p-5 sm:p-6">
        <h3 className="text-h3">{t(engineering.areas[7].title)}</h3>
        <p className="text-body text-muted-foreground">{t(engineering.areas[7].implementation)}</p>
        <p className="text-body text-warning">{t(engineering.areas[7].verification)}</p>
      </Card>
    </Section>
  );
}
