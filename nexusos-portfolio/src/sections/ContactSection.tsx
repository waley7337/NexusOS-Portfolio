import { useEffect, useRef, useState } from "react";
import { AppWindow, Check, Copy, Github, LogIn, Mail, MapPin, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Row, RowGroup } from "@/components/ui/structure";
import { cn } from "@/lib/utils";
import { affiliations, contactLabels, personalEmail } from "~/data/contact";
import { contactCopy } from "~/data/positioning";
import { profile } from "~/data/profile";
import { otherProjects } from "~/data/projects";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { ui } from "~/i18n/ui";
import { Section } from "~/sections/Section";
import { isUpworkView, upworkContact } from "~/lib/upworkView";
import { sectionTitle } from "~/sections/registry";

const ghostProtocolHref = otherProjects.find((project) => project.name === "Ghost Protocol")?.demo?.href;

function CopyEmail({ email }: { email: string }) {
  const t = usePick();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current !== null) window.clearTimeout(timer.current); }, []);
  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      ok = false;
    }
    setState(ok ? "copied" : "failed");
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        className="focus-ring inline-flex h-7 items-center gap-1 rounded-control px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-label={t(contactLabels.copyAddress(email))}
        onClick={copy}
      >
        {state === "copied" ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        {t(contactLabels.copy)}
      </button>
      <span role="status" aria-live="polite" className="text-xs text-muted-foreground">
        {state === "copied" ? t(contactLabels.copied) : state === "failed" ? t(contactLabels.copyFailed) : ""}
      </span>
    </span>
  );
}

function EmailLink({ email, testId }: { email: string; testId: string }) {
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <a className="focus-ring break-all rounded-control text-sm font-medium text-foreground hover:text-primary" href={`mailto:${email}`} data-testid={testId}>
        {email}
      </a>
      <CopyEmail email={email} />
    </span>
  );
}

function ContactChannels() {
  const t = usePick();
  return (
    <div className="grid gap-4 lg:grid-cols-2" data-testid="contact-channels">
      <Card className="space-y-4 p-6" data-testid="contact-independent">
        <div className="space-y-1">
          <h3 className="text-h4">{t(contactLabels.independentTitle)}</h3>
          <p className="text-small text-muted-foreground">{t(contactLabels.independentNote)}</p>
        </div>
        <RowGroup>
          <Row marker={<Mail className="h-4 w-4" />} register={t(contactLabels.personalEmail)}>
            <EmailLink email={personalEmail} testId="contact-personal-email" />
          </Row>
          <Row marker={<Phone className="h-4 w-4" />} register={t(ui.phone)}>
            <a className="focus-ring rounded-control text-sm hover:text-primary" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              {profile.phone}
            </a>
          </Row>
        </RowGroup>
        <a className={cn(buttonVariants({ size: "lg" }), "contact-cta")} href={`mailto:${personalEmail}?subject=${encodeURIComponent(t(contactCopy.subject))}`}>
          <Mail aria-hidden="true" />
          {t(ui.getInTouch)}
        </a>
      </Card>
      <Card className="space-y-4 p-6" data-testid="contact-affiliations">
        <div className="space-y-1">
          <h3 className="text-h4">{t(contactLabels.affiliationsTitle)}</h3>
          <p className="text-small text-muted-foreground">{t(contactLabels.affiliationsNote)}</p>
        </div>
        <ul className="space-y-3">
          {affiliations.map((org) => (
            <li key={org.company} className="flex items-start gap-4 rounded-control border border-border/60 p-4" data-affiliation={org.company}>
              <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-control bg-white/95 p-2">
                <img src={org.logo} alt={t(contactLabels.logoAlt(org.company))} className="max-h-8 max-w-full object-contain" loading="lazy" />
              </span>
              <span className="min-w-0 space-y-1">
                <span className="block text-sm font-medium text-foreground">{org.company}</span>
                {org.role && <span className="block text-small text-muted-foreground">{t(org.role)}</span>}
                <EmailLink email={org.email} testId={`contact-email-${org.company.split(" ")[0].toLowerCase()}`} />
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function ContactBody() {
  const t = usePick();
  const upwork = isUpworkView();
  return (
    <>
      {upwork && (
        <p className="text-body text-foreground" data-testid="upwork-contact">{t(upworkContact)}</p>
      )}
      <RowGroup>
        {!upwork && (
          <Row marker={<Github className="h-4 w-4" />} register={t(ui.github)}>
            <a className="focus-ring rounded-control text-sm hover:text-primary" href={profile.github} target="_blank" rel="noreferrer">
              github.com/waley7337
            </a>
          </Row>
        )}
        <Row marker={<LogIn className="h-4 w-4" />} register={t(ui.liveApp)}>
          <a className="focus-ring rounded-control text-sm hover:text-primary" href={profile.liveApp.url} target="_blank" rel="noreferrer">
            {profile.liveApp.host}/login
          </a>
          <p className="text-small text-muted-foreground">{t(profile.liveApp.note)}</p>
        </Row>
        {ghostProtocolHref && (
          <Row marker={<AppWindow className="h-4 w-4" />} register="Ghost Protocol">
            <a className="focus-ring rounded-control text-sm hover:text-primary" href={ghostProtocolHref} target="_blank" rel="noreferrer">
              Ghost Protocol
            </a>
          </Row>
        )}
        <Row marker={<MapPin className="h-4 w-4" />} register={t(ui.location)}>
          <p className="text-sm">{t(profile.location)}</p>
          <p className="text-small text-muted-foreground">{t(profile.availability)}</p>
        </Row>
      </RowGroup>
    </>
  );
}

function ContactNote() {
  const t = usePick();
  return <p className="contact-note text-machine">{t(ui.builtOnDesignSystemLong)}</p>;
}

export function ContactSection() {
  const { language } = usePortfolioLanguage();
  const t = usePick();
  return (
    <Section id="contact" title={sectionTitle("contact", language)} subtitle={t(ui.contactSubtitle)}>
      <Card className="space-y-2 p-6" data-testid="contact-pitch">
        <h3 className="text-h3">{t(contactCopy.heading)}</h3>
        <p className="max-w-3xl text-body text-muted-foreground">{t(contactCopy.body)}</p>
        <p className="text-small text-muted-foreground">{t(contactCopy.upwork)} {t(contactCopy.cv)}</p>
      </Card>
      {!isUpworkView() && <ContactChannels />}
      <Card className="p-6">
        <ContactBody />
      </Card>
      <ContactNote />
    </Section>
  );
}
