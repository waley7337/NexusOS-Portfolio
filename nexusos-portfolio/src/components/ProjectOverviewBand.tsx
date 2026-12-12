import type { ReactNode } from "react";
import { ProjectProgress } from "~/components/ProjectProgress";

export function ProjectOverviewBand({ id, children, actions }: { id: string; children: ReactNode; actions: ReactNode }) {
  return (
    <div className="project-band">
      <div className="min-w-0 space-y-3">{children}</div>
      <ProjectProgress id={id} />
      <div className="flex min-w-0 flex-wrap content-start gap-2">{actions}</div>
    </div>
  );
}
