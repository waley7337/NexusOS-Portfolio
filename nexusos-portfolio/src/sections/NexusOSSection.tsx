import { ExternalLink, FileText, Github, LogIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Row, RowGroup } from "@/components/ui/structure";
import { caseStudy, interfaceShots } from "~/data/assets";
import { nexusos } from "~/data/nexusos";
import { profile } from "~/data/profile";
import { NexusCompanyDemoCard } from "~/components/DemoAccessCards";
import { ProjectWalkthrough } from "~/components/ProjectWalkthrough";
import { ProjectScreenshots } from "~/components/ProjectScreenshots";
import { ProjectOverviewBand } from "~/components/ProjectOverviewBand";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { ui } from "~/i18n/ui";
import { sectionTitle } from "~/sections/registry";
import { Section } from "~/sections/Section";
import { CaseStudyGlance } from "~/components/CaseStudyGlance";
import { nexusGithub } from "~/data/demoAccess";
import { isUpworkView } from "~/lib/upworkView";
import { nexusGlance } from "~/data/positioning";

export function NexusOSSection() {
  const { language } = usePortfolioLanguage();
  const t = usePick();

  return (
    <Section id="nexusos" title={sectionTitle("nexusos", language)} subtitle={t(ui.featuredSubtitle)}>
      <Card className="p-5 sm:p-6" data-layout="horizontal" data-testid="nexusos-project-card">
        <ProjectOverviewBand id="nexusos" actions={
          <>
            <a
              className={buttonVariants({ variant: "primary", size: "sm" })}
              href={profile.liveApp.url}
              target="_blank"
              rel="noreferrer"
              title={t(profile.liveApp.note)}
              data-testid="live-app-link"
            >
              <LogIn aria-hidden="true" />
              {t(ui.liveAppSignIn)}
            </a>
            <a className={buttonVariants({ variant: "outline", size: "sm" })} href={caseStudy.src} target="_blank" rel="noreferrer">
              <FileText aria-hidden="true" />
              {t(ui.caseStudy)}
            </a>
            <a className={buttonVariants({ variant: "outline", size: "sm" })} href={isUpworkView() ? nexusGithub : profile.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              {t(isUpworkView() ? ui.github : ui.githubProfile)}
            </a>
          </>
        }>
          <h3 className="text-h2">NexusOS</h3>
          <p className="text-body text-muted-foreground">{t(nexusos.subtitle)}</p>
          {nexusos.summary.map((paragraph) => (
            <p key={paragraph.en.slice(0, 24)} className="text-body text-muted-foreground">
              {t(paragraph)}
            </p>
          ))}
          <p className="text-small text-foreground" data-testid="project-status">
            {t(nexusos.status.headline)}
          </p>
          <p className="text-small text-muted-foreground">
            <span className="text-machine mr-2">{t(ui.role)}</span>
            {t(nexusos.role)}
          </p>
        </ProjectOverviewBand>
        <RowGroup className="mt-6 border-t border-line-soft pt-2">
          <Row register={<Badge variant="success">{t(ui.implemented)}</Badge>}>
            <p className="text-small text-muted-foreground">{t(nexusos.status.implemented)}</p>
          </Row>
          <Row register={<Badge variant="warning">{t(ui.partial)}</Badge>}>
            <p className="text-small text-muted-foreground">{t(nexusos.status.partial)}</p>
          </Row>
          <Row register={<Badge>{t(ui.future)}</Badge>}>
            <p className="text-small text-muted-foreground">{t(nexusos.status.future)}</p>
          </Row>
          <Row register={<Badge variant="accent">{t(ui.liveApp)}</Badge>}>
            <a
              className="focus-ring rounded-control text-sm font-medium text-primary hover:underline"
              href={profile.liveApp.url}
              target="_blank"
              rel="noreferrer"
            >
              {profile.liveApp.host}/login
            </a>
            <a
              className={buttonVariants({ variant: "outline", size: "sm" })}
              href={profile.liveApp.url}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink aria-hidden="true" />
              {t(ui.openDemo)}
            </a>
            <p className="text-small text-muted-foreground" data-testid="live-app-note">
              {t(profile.liveApp.note)}
            </p>
          </Row>
        </RowGroup>
        <p className="text-machine mt-3">{t(nexusos.status.asOf)}</p>
      </Card>
      <CaseStudyGlance glance={nexusGlance} project="nexusos" />

      <NexusCompanyDemoCard idSuffix="-overview" />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nexusos.highlights.map((h) => (
          <Card key={h.title.en} className="p-5">
            <p className="text-h4">{t(h.title)}</p>
            <p className="mt-2 text-small leading-relaxed text-muted-foreground">{t(h.body)}</p>
          </Card>
        ))}
      </div>

      <ProjectWalkthrough project="nexusos" />
      <ProjectScreenshots shots={interfaceShots} note={nexusos.interfaceNote} />

      <RowGroup className="border-y border-line-soft">
        {nexusos.stack.map((s) => (
          <Row key={s.label.en} register={t(s.label)}>
            <p className="text-sm">{t(s.value)}</p>
          </Row>
        ))}
      </RowGroup>
    </Section>
  );
}
