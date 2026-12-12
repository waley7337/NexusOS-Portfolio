import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { consultationCta, contactCopy, services, servicesCta, servicesIntro } from "~/data/positioning";
import { profile } from "~/data/profile";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { l10n } from "~/i18n/l10n";
import { sectionTitle } from "~/sections/registry";
import { Section } from "~/sections/Section";
import { isUpworkView, upworkCta } from "~/lib/upworkView";

const seeWork = l10n("See it in", "Belegt in", "Voir dans");

export function ServicesSection() {
  const { language } = usePortfolioLanguage();
  const t = usePick();
  const upwork = isUpworkView();
  const mailto = upwork ? "#contact" : `mailto:${profile.email}?subject=${encodeURIComponent(t(contactCopy.consultationSubject))}`;
  return (
    <Section id="services" title={sectionTitle("services", language)} subtitle={t(servicesIntro)}>
      <ul className="grid gap-3 md:grid-cols-2">
        {services.map((service) => (
          <li key={service.title.en}>
            <Card className="portfolio-lift flex h-full flex-col gap-2 p-5">
              <h3 className="text-h4">{t(service.title)}</h3>
              <p className="text-small leading-relaxed text-muted-foreground">{t(service.outcome)}</p>
              <p className="mt-auto pt-2 text-machine">
                {t(seeWork)}{" "}
                {service.proof.map((link, index) => (
                  <span key={link.href}>
                    {index > 0 && " · "}
                    <a className="focus-ring rounded-control text-primary hover:underline" href={link.href}>{link.label}</a>
                  </span>
                ))}
              </p>
            </Card>
          </li>
        ))}
      </ul>
      <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="max-w-2xl text-body text-foreground">{t(servicesCta)}</p>
        <a className={cn(buttonVariants({ size: "lg" }), "shrink-0")} href={mailto}>
          <Mail aria-hidden="true" />
          {t(upwork ? upworkCta : consultationCta)}
        </a>
      </Card>
    </Section>
  );
}
