import { Card } from "@/components/ui/card";
import { glanceLabels, type CaseStudyGlance as Glance } from "~/data/positioning";
import { usePick } from "~/i18n/language";

/** Problem, role and value: the same three answers at the top of every case study. */
export function CaseStudyGlance({ glance, project }: { glance: Glance; project: string }) {
  const t = usePick();
  const rows = [
    [glanceLabels.problem, glance.problem],
    [glanceLabels.role, glance.role],
    [glanceLabels.value, glance.value],
  ] as const;
  return (
    <Card className="p-5 sm:p-6" data-testid={`${project}-glance`}>
      <h3 className="sr-only">{t(glanceLabels.heading)}</h3>
      <dl className="grid gap-5 lg:grid-cols-3">
        {rows.map(([label, body]) => (
          <div key={label.en} className="min-w-0 space-y-2 border-t border-line-soft pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0 lg:first:border-l-0 lg:first:pl-0">
            <dt className="text-machine text-primary">{t(label)}</dt>
            <dd className="text-small leading-relaxed text-muted-foreground">{t(body)}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
