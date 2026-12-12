import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export function ProjectWorkflowSteps({ steps }: { steps: readonly { index: string; title: string; body: string; details?: ReactNode }[] }) {
  return (
    <>
      {steps.map((step) => (
        <Card key={step.index} className="grid gap-3 p-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:items-start">
          <p className="text-machine text-primary">{step.index}</p>
          <div className="min-w-0 space-y-2">
            <h3 className="text-h4">{step.title}</h3>
            <p className="text-small leading-relaxed text-muted-foreground">{step.body}</p>
            {step.details}
          </div>
        </Card>
      ))}
    </>
  );
}
