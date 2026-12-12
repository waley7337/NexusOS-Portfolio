import { ArrowRight, Building2, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Ticks } from "@/components/ui/structure";
import { hero, position, proof } from "~/data/positioning";
import { profile } from "~/data/profile";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { sectionTitle } from "~/sections/registry";

export function Hero() {
  const { language } = usePortfolioLanguage();
  const t = usePick();

  return (
    <section id="overview" aria-label={sectionTitle("overview", language)} className="portfolio-section">
      <div className="relative space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent" data-testid="current-position">
            <Building2 aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
            {t(hero.eyebrow)}
          </Badge>
        </div>
        <div className="space-y-4">
          <p className="text-h3 text-foreground/90">
            {profile.name}
            <span className="text-muted-foreground"> · {t(position.positioning)}</span>
          </p>
          <h1 className="text-display max-w-4xl text-balance">{t(hero.headline)}</h1>
        </div>
        <p className="max-w-3xl text-body-lg text-muted-foreground">{t(hero.intro)}</p>
        <div className="flex flex-wrap gap-2">
          <a className={buttonVariants({ size: "lg" })} href="#contact" data-testid="hero-primary-cta">
            <Mail aria-hidden="true" />
            {t(hero.primaryCta)}
          </a>
          <a className={buttonVariants({ variant: "secondary", size: "lg" })} href="#dispomonster">
            {t(hero.secondaryCta)}
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <Card className="p-5 sm:p-6" data-testid="current-work">
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{t(hero.current)}</p>
      </Card>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {proof.map((item) => (
            <Card key={item.value + item.label.en} className="portfolio-lift relative p-5">
              <Ticks />
              <p className="text-h2 leading-tight text-foreground">{item.value}</p>
              <p className="mt-3 text-small leading-snug text-muted-foreground">{t(item.label)}</p>
            </Card>
          ))}
        </div>
        <p className="text-machine">{t(hero.proofCaption)}</p>
      </div>
    </section>
  );
}
