import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Asset } from "~/data/assets";
import { usePick } from "~/i18n/language";
import { l10n } from "~/i18n/l10n";
import { ui } from "~/i18n/ui";

const words = {
  previous: l10n("Previous screenshot", "Vorheriger Screenshot", "Capture précédente"),
  next: l10n("Next screenshot", "Nächster Screenshot", "Capture suivante"),
  close: l10n("Close gallery", "Galerie schließen", "Fermer la galerie"),
  of: l10n("of", "von", "sur"),
};

/**
 * Fullscreen gallery for one project's screenshots. Shows the original
 * high-resolution capture (the lighter preview stays underneath while it
 * loads), steps with the buttons or the arrow keys, and returns focus to the
 * thumbnail that opened it.
 */
export function ScreenshotLightbox({
  shots,
  index,
  onIndexChange,
  onClose,
}: {
  shots: Asset[];
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const t = usePick();
  const open = index !== null;
  const shot = open ? shots[index] : null;
  const [loaded, setLoaded] = useState<string | null>(null);
  const count = shots.length;

  useEffect(() => {
    if (index === null || count < 2) return;
    // Warm the neighbours so stepping feels immediate.
    for (const offset of [1, -1]) {
      const neighbour = shots[(index + offset + count) % count];
      const image = new Image();
      image.src = neighbour.src;
    }
  }, [index, count, shots]);

  const step = (offset: number) => {
    if (index === null) return;
    onIndexChange((index + offset + count) % count);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      {shot && (
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="lightbox-scrim fixed inset-0 z-overlay" />
          <DialogPrimitive.Content
            className="lightbox fixed inset-0 z-modal flex flex-col outline-none"
            data-testid="screenshot-lightbox"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                step(1);
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                step(-1);
              }
            }}
          >
            <header className="flex shrink-0 items-start gap-4 px-4 pb-3 pt-4 sm:px-6">
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-machine" aria-live="polite">
                  {index! + 1} {t(words.of)} {count}
                </p>
                <DialogPrimitive.Title className="text-h3">{t(shot.title)}</DialogPrimitive.Title>
                <DialogPrimitive.Description className="max-w-3xl text-small leading-relaxed text-muted-foreground">
                  {t(shot.description)}
                </DialogPrimitive.Description>
              </div>
              <a
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden sm:inline-flex")}
                href={shot.src}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink aria-hidden="true" />
                {t(ui.openFullResolution)}
              </a>
              <DialogPrimitive.Close className={buttonVariants({ variant: "ghost", size: "icon" })} aria-label={t(words.close)}>
                <X aria-hidden="true" />
              </DialogPrimitive.Close>
            </header>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-16">
              <div className="relative flex h-full w-full items-center justify-center">
                {shot.preview && loaded !== shot.src && (
                  <img src={shot.preview} alt="" aria-hidden="true" className="lightbox-image absolute" />
                )}
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={t(shot.title)}
                  decoding="async"
                  onLoad={() => setLoaded(shot.src)}
                  className={cn("lightbox-image relative", loaded !== shot.src && shot.preview && "opacity-0")}
                />
              </div>
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={t(words.previous)}
                    className={cn(buttonVariants({ variant: "secondary", size: "icon" }), "lightbox-nav left-2 sm:left-4")}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={t(words.next)}
                    className={cn(buttonVariants({ variant: "secondary", size: "icon" }), "lightbox-nav right-2 sm:right-4")}
                  >
                    <ChevronRight aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {count > 1 && (
              <nav className="flex shrink-0 justify-center gap-1.5 px-4 pb-5" aria-label={t(ui.screenshots)}>
                {shots.map((entry, position) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onIndexChange(position)}
                    aria-label={t(entry.title)}
                    aria-current={position === index ? "true" : undefined}
                    className="lightbox-dot focus-ring"
                  />
                ))}
              </nav>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </DialogPrimitive.Root>
  );
}
