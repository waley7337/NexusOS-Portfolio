import { Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { about, position } from "~/data/positioning";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { sectionTitle } from "~/sections/registry";
import { Section } from "~/sections/Section";

export function TransparencySection() {
  const { language } = usePortfolioLanguage();
  const t = usePick();

  return (
    <Section id="transparency" title={sectionTitle("transparency", language)}>
      <div className="grid gap-3">
        <Card className="space-y-3 p-5 sm:p-6" data-testid="about-position">
          <div className="flex items-center gap-2">
            <Building2 aria-hidden="true" className="h-4 w-4 text-primary" />
            <h3 className="text-h4">{t(about.positionHeading)}</h3>
          </div>
          <p className="text-machine">
            {t(position.title)} · {position.employer} · {t(position.place)}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">{t(about.positionBody)}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{t(about.teamBody)}</p>
        </Card>
        <Card className="p-5 sm:p-6">
          <h3 className="text-h4">{t(about.methodHeading)}</h3>
          <ol className="mt-5 space-y-5">
            {about.method.map((step, index) => (
              <li
                key={step.en}
                className="grid gap-3 border-t border-line-soft pt-5 first:border-t-0 first:pt-0 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:items-start"
              >
                <p className="text-machine text-primary">{String(index + 1).padStart(2, "0")}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(step)}</p>
              </li>
            ))}
          </ol>
        </Card>
        <Card className="space-y-3 p-5 sm:p-6">
          <h3 className="text-h4">{t(about.toolsHeading)}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{t(about.tools)}</p>
        </Card>
      </div>
    </Section>
  );
}
