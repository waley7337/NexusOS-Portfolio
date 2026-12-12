import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScreenshotLightbox } from "~/components/ScreenshotLightbox";
import type { Asset } from "~/data/assets";
import type { L10n } from "~/i18n/l10n";
import { usePick } from "~/i18n/language";
import { ui } from "~/i18n/ui";

/** Screenshot grid with a shared fullscreen gallery. Same layout for every project. */
export function ProjectScreenshots({ shots, note, detailed = false }: { shots: Asset[]; note: L10n<string>; detailed?: boolean }) {
  const t = usePick();
  const [index, setIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <p className="eyebrow">{t(ui.screenshots)}</p>
      <div className={detailed ? "grid gap-4 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-4"}>
        {shots.map((shot, position) => (
          <Card key={shot.id} interactive className="group overflow-hidden">
            <button type="button" className="focus-ring block w-full text-left" onClick={() => setIndex(position)}>
              <span className="relative block">
                <img
                  src={shot.preview ?? shot.src}
                  alt={t(shot.title)}
                  loading="lazy"
                  className="aspect-[16/10] w-full bg-surface-1 object-contain"
                />
                <Maximize2
                  aria-hidden="true"
                  className="absolute right-2 top-2 h-7 w-7 rounded-control bg-surface-2/80 p-1.5 text-muted-foreground opacity-0 transition-opacity duration-fast group-hover:opacity-100"
                />
              </span>
              <span aria-hidden="true" className="block p-3 text-sm font-medium">{t(shot.title)}</span>
              {detailed && <span className="block px-3 pb-3 text-small text-muted-foreground">{t(shot.description)}</span>}
            </button>
          </Card>
        ))}
      </div>
      <p className="text-small text-muted-foreground">{t(note)}</p>
      <ScreenshotLightbox shots={shots} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </div>
  );
}
