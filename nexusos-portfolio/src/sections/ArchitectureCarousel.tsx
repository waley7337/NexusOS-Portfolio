import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, RotateCcw, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { AssetActions } from "~/components/AssetPreviewDialog";
import { blockPreviewGesture } from "~/components/previewGuard";
import type { Asset } from "~/data/assets";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { l10n, type PortfolioLanguage } from "~/i18n/l10n";
import { inspectName, nextControlName, previousControlName, ui } from "~/i18n/ui";
import "~/styles/dispomonster-carousel.css";

/** Implementation state of what a diagram shows. Proposed work is never shown as built. */
export type DiagramStatusTone = "implemented" | "verified" | "proposed";

export interface ArchitectureDiagram {
  asset: Asset;
  label: string;
  copy: string;
  /** Optional badge stating whether the diagram shows built, verified or proposed work. */
  status?: { tone: DiagramStatusTone; label: string };
}

const STATUS_VARIANT = { implemented: "accent", verified: "success", proposed: "warning" } as const;

const carouselText = {
  choose: l10n("Choose a diagram", "Diagramm auswählen", "Choisir un schéma"),
  position: l10n("Diagram {n} of {count}", "Diagramm {n} von {count}", "Schéma {n} sur {count}"),
  show: l10n("Show diagram {n}: {title}", "Diagramm {n} anzeigen: {title}", "Afficher le schéma {n} : {title}"),
  zoomIn: l10n("Zoom in", "Vergrößern", "Zoom avant"),
  zoomOut: l10n("Zoom out", "Verkleinern", "Zoom arrière"),
  zoomReset: l10n("Reset zoom", "Zoom zurücksetzen", "Réinitialiser le zoom"),
  zoomHint: l10n(
    "Scroll, pinch or use + and − to zoom; drag to pan; double-click to reset.",
    "Zum Zoomen scrollen, mit zwei Fingern ziehen oder + und − drücken; zum Verschieben ziehen; Doppelklick setzt zurück.",
    "Faites défiler, pincez ou utilisez + et − pour zoomer ; faites glisser pour déplacer ; double-cliquez pour réinitialiser.",
  ),
};

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function positionName(n: number, count: number, language: PortfolioLanguage) {
  return fill(carouselText.position[language], { n, count });
}

function StatusBadge({ status }: { status: NonNullable<ArchitectureDiagram["status"]> }) {
  return (
    <Badge variant={STATUS_VARIANT[status.tone]} data-status={status.tone} data-testid="diagram-status">
      {status.label}
    </Badge>
  );
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const FLY_MS = 720;
/** Index steps start slow and then move quickly, matching the eased slider in the linear-carousel reference. */
const SLIDE_EASE = "cubic-bezier(0.62, 0.05, 0.9, 0.35)";
const TRAVEL_MS = 900;
const MAX_SCALE = 1;
const MIN_SCALE = 0.5;
/** Matches `.arch-flight` so the open animation scales to the real viewer. */
function flightWidth() {
  return Math.min(1680, window.innerWidth - 48);
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
}

function wrappedDelta(i: number, index: number, count: number) {
  let d = i - index;
  d %= count;
  if (d > count / 2) d -= count;
  if (d < -count / 2) d += count;
  return d;
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/**
 * Linear carousel. An index slider centres one diagram; the others sit beside
 * it at the reference minimum scale (50 when the centre is 100). The strip
 * eases to a new index only when commanded — click, drag, arrow keys, or the
 * previous and next controls — and wraps. prefers-reduced-motion replaces the
 * travel with an instant change. Full-resolution files load only after a card
 * is opened.
 */
export function ArchitectureCarousel({
  diagrams,
  controlLabel = "architecture diagram",
  className,
  indicators = false,
  zoomControls = false,
}: {
  diagrams: ArchitectureDiagram[];
  /** Accessible name for the previous and next controls. Defaults keep the architecture tests stable. */
  controlLabel?: string;
  /** Scopes a project identity (accent colours) to this instance and its fullscreen viewer. */
  className?: string;
  /** Adds a slide counter and indicator dots. */
  indicators?: boolean;
  /** Adds zoom buttons, + and − keys, and swipe between diagrams in the fullscreen viewer. */
  zoomControls?: boolean;
}) {
  const { language } = usePortfolioLanguage();
  const t = usePick();
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const mobile = useMedia("(max-width: 767px)");
  const count = diagrams.length;
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const movedRef = useRef(false);
  const dragRef = useRef<{ x: number } | null>(null);
  const placed = useRef<number[] | null>(null);
  const [index, setIndex] = useState(0);
  const [inspect, setInspect] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const restoreRef = useRef<HTMLButtonElement | null>(null);
  const deltas = diagrams.map((_, i) => wrappedDelta(i, index, count));
  const jumps = deltas.map((d, i) => placed.current !== null && Math.abs(d - placed.current[i]) > 1);

  useEffect(() => {
    placed.current = deltas;
  });

  const goTo = (next: number) => setIndex(((next % count) + count) % count);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (inspect !== null) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.button ?? 0) !== 0 || inspect !== null) return;
    // Capturing here retargets the click away from the diagram button, so a
    // tap never opens the viewer. Capture only after the gesture is a drag.
    movedRef.current = false;
    dragRef.current = { x: e.clientX };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) <= 8) return;
    movedRef.current = true;
    const el = e.currentTarget;
    if (typeof el.setPointerCapture !== "function") return;
    try {
      if (typeof el.hasPointerCapture !== "function" || !el.hasPointerCapture(e.pointerId)) {
        el.setPointerCapture(e.pointerId);
      }
    } catch {
      /* The pointer can already be gone in tests. */
    }
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || !movedRef.current) return;
    const dx = e.clientX - drag.x;
    if (dx <= -48) goTo(index + 1);
    else if (dx >= 48) goTo(index - 1);
  };

  const open = (i: number, el: HTMLButtonElement) => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    restoreRef.current = el;
    setLoaded((prev) => ({ ...prev, [diagrams[i].asset.id]: true }));
    setInspect(i);
    goTo(i);
  };

  const close = () => setInspect(null);

  const stepInspect = (dir: number) => {
    if (inspect === null) return;
    const next = (inspect + dir + count) % count;
    setLoaded((prev) => ({ ...prev, [diagrams[next].asset.id]: true }));
    setInspect(next);
    goTo(next);
  };

  return (
    <div
      className={["grid items-center gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]", className].filter(Boolean).join(" ")}
      onKeyDown={onKeyDown}
    >
      <div
        className="arch-linear"
        data-reduced={reduced ? "true" : "false"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {diagrams.map((diagram, i) => {
          const d = deltas[i];
          const scale = d === 0 ? MAX_SCALE : MIN_SCALE;
          const tilt = reduced || d === 0 ? 0 : clamp(d * -14, -22, 22);
          return (
            <button
              key={diagram.asset.id}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              type="button"
              className="arch-card preview-guard focus-ring"
              data-tilt={String(tilt)}
              data-preview-guard="true"
              aria-label={inspectName(t(diagram.asset.title), language)}
              data-status={diagram.status?.tone}
              aria-current={i === index ? "true" : undefined}
              onContextMenu={blockPreviewGesture}
              onDragStart={blockPreviewGesture}
              onClick={(e) => open(i, e.currentTarget)}
              style={{
                transform: `translate(-50%, -50%) translateX(calc(${d} * (96% + 18px))) rotateY(${tilt}deg) scale(${scale})`,
                transition: reduced || jumps[i] ? "none" : `transform ${TRAVEL_MS}ms ${SLIDE_EASE}`,
                zIndex: 10 - Math.abs(d),
              }}
            >
              <span className="arch-face">
                <img src={diagram.asset.preview ?? diagram.asset.src} alt="" loading="lazy" draggable={false} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <div className="arch-captions">
          {diagrams.map((diagram, i) => {
            const active = index === i;
            return (
              <div key={diagram.asset.id} className="arch-caption space-y-2" data-active={active ? "true" : "false"} aria-hidden={active ? undefined : true}>
                {diagram.status ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="eyebrow">{diagram.label}</p>
                    <StatusBadge status={diagram.status} />
                  </div>
                ) : (
                  <p className="eyebrow">{diagram.label}</p>
                )}
                <h3 className="text-h2">{t(diagram.asset.title)}</h3>
                <p className="text-body text-muted-foreground">{diagram.copy}</p>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={buttonVariants({ variant: "outline", size: "sm" })}
            aria-label={previousControlName(controlLabel, language)}
            onClick={() => goTo(index - 1)}
          >
            {t(ui.previous)}
          </button>
          <button
            type="button"
            className={buttonVariants({ variant: "outline", size: "sm" })}
            aria-label={nextControlName(controlLabel, language)}
            onClick={() => goTo(index + 1)}
          >
            {t(ui.next)}
          </button>
          {indicators && (
            <p className="arch-counter text-machine" aria-live="polite" aria-atomic="true" data-testid="diagram-counter">
              <span aria-hidden="true">
                {pad(index + 1)} / {pad(count)}
              </span>
              <span className="sr-only">{positionName(index + 1, count, language)}</span>
            </p>
          )}
        </div>
        {indicators && (
          <div className="arch-dots" role="group" aria-label={t(carouselText.choose)}>
            {diagrams.map((diagram, i) => (
              <button
                key={diagram.asset.id}
                type="button"
                className="arch-dot focus-ring"
                data-active={i === index ? "true" : "false"}
                data-status={diagram.status?.tone}
                aria-label={fill(carouselText.show[language], { n: i + 1, title: t(diagram.asset.title) })}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>

      {inspect !== null && (
        <InspectView
          diagram={diagrams[inspect]}
          className={className}
          position={indicators ? { n: inspect + 1, count } : undefined}
          zoomControls={zoomControls}
          reduced={reduced || mobile}
          lite={mobile}
          src={loaded[diagrams[inspect].asset.id] ? diagrams[inspect].asset.src : diagrams[inspect].asset.preview ?? diagrams[inspect].asset.src}
          origin={cardRefs.current[inspect]}
          onClose={() => {
            close();
            restoreRef.current?.focus();
          }}
          onStep={stepInspect}
        />
      )}
    </div>
  );
}

function InspectView({
  diagram,
  className,
  position,
  zoomControls,
  reduced,
  lite,
  src,
  origin,
  onClose,
  onStep,
}: {
  diagram: ArchitectureDiagram;
  className?: string;
  position?: { n: number; count: number };
  zoomControls: boolean;
  reduced: boolean;
  lite: boolean;
  src: string;
  origin: HTMLButtonElement | null;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const t = usePick();
  const { language } = usePortfolioLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const canFly = !reduced && typeof requestAnimationFrame === "function";
  const [phase, setPhase] = useState<"from" | "open" | "back">(canFly ? "from" : "open");
  const onCloseRef = useRef(onClose);
  const onStepRef = useRef(onStep);
  onCloseRef.current = onClose;
  onStepRef.current = onStep;
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const pan = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const zoomControlsRef = useRef(zoomControls);
  zoomControlsRef.current = zoomControls;
  const zoomBy = (factor: number) =>
    setView((v) => {
      const scale = clamp(v.scale * factor, 1, 4);
      return scale <= 1 ? { scale: 1, x: 0, y: 0 } : { ...v, scale };
    });

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !canFly || phase !== "from") return;
    const rect = origin?.getBoundingClientRect();
    const finalW = flightWidth();
    const tilt = Number(origin?.dataset.tilt || 18);
    const from = rect
      ? `translate(calc(-50% + ${rect.left + rect.width / 2 - window.innerWidth / 2}px), calc(-50% + ${rect.top + rect.height / 2 - window.innerHeight / 2}px)) rotateY(${Number.isFinite(tilt) ? tilt : 18}deg) scale(${Math.max(0.18, rect.width / finalW)})`
      : "translate(-50%, -50%) scale(0.92)";
    card.style.transition = "none";
    card.style.transform = from;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        card.style.transition = `transform ${FLY_MS}ms ${EASE}`;
        card.style.transform = "translate(-50%, -50%) rotateY(0deg) scale(1)";
        setPhase("open");
      });
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [canFly, origin, phase]);

  const requestClose = () => {
    const card = cardRef.current;
    const rect = origin?.getBoundingClientRect();
    if (!canFly || !card || !rect || rect.width < 2) {
      onCloseRef.current();
      return;
    }
    const finalW = flightWidth();
    card.style.transition = `transform ${FLY_MS}ms ${EASE}`;
    const tilt = Number(origin?.dataset.tilt || 18);
    card.style.transform = `translate(calc(-50% + ${rect.left + rect.width / 2 - window.innerWidth / 2}px), calc(-50% + ${rect.top + rect.height / 2 - window.innerHeight / 2}px)) rotateY(${Number.isFinite(tilt) ? tilt : 18}deg) scale(${Math.max(0.18, rect.width / finalW)})`;
    setPhase("back");
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      onCloseRef.current();
    };
    card.addEventListener("transitionend", finish, { once: true });
    window.setTimeout(finish, FLY_MS + 50);
  };

  useEffect(() => {
    const nodes = [document.documentElement, document.body];
    const main = document.getElementById("main");
    if (main) nodes.push(main);
    const previous = nodes.map((el) => el.style.overflow);
    for (const el of nodes) el.style.overflow = "hidden";
    return () => {
      nodes.forEach((el, i) => {
        el.style.overflow = previous[i] ?? "";
      });
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const focusable = () =>
      [...root.querySelectorAll<HTMLElement>("button, [href], [tabindex]:not([tabindex='-1'])")].filter(
        (el) => !el.hasAttribute("disabled"),
      );
    const timer = window.setTimeout(() => (root.querySelector<HTMLElement>("[data-autofocus]") ?? focusable()[0])?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setView({ scale: 1, x: 0, y: 0 });
        onStepRef.current(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setView({ scale: 1, x: 0, y: 0 });
        onStepRef.current(-1);
        return;
      }
      if (zoomControlsRef.current && (e.key === "+" || e.key === "=" || e.key === "-" || e.key === "0")) {
        e.preventDefault();
        if (e.key === "0") setView({ scale: 1, x: 0, y: 0 });
        else zoomBy(e.key === "-" ? 1 / 1.5 : 1.5);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [diagram.asset.id]);

  useEffect(() => {
    const el = rootRef.current?.querySelector<HTMLElement>(".arch-zoom");
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1.08 : 0.92;
      setView((v) => ({ ...v, scale: clamp(v.scale * dir, 1, 4), x: v.scale * dir <= 1 ? 0 : v.x, y: v.scale * dir <= 1 ? 0 : v.y }));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onZoomPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointers.current.size === 1) {
      pan.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
      swipe.current = view.scale <= 1 ? { x: e.clientX, y: e.clientY } : null;
    }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: view.scale };
      pan.current = null;
      swipe.current = null;
    }
  };
  const onZoomPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const scale = clamp(pinch.current.scale * (dist / pinch.current.dist), 1, 4);
      setView((v) => ({ ...v, scale, x: scale <= 1 ? 0 : v.x, y: scale <= 1 ? 0 : v.y }));
      return;
    }
    if (pan.current && view.scale > 1) {
      setView((v) => ({
        ...v,
        x: pan.current!.vx + (e.clientX - pan.current!.x),
        y: pan.current!.vy + (e.clientY - pan.current!.y),
      }));
    }
  };
  const onZoomPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipe.current;
    if (zoomControls && start && e.type === "pointerup" && pointers.current.size === 1 && view.scale <= 1) {
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swipe.current = null;
        pointers.current.delete(e.pointerId);
        pan.current = null;
        onStep(dx < 0 ? 1 : -1);
        return;
      }
    }
    if (pointers.current.size <= 1) swipe.current = null;
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) pan.current = null;
  };

  return createPortal(
    <div ref={rootRef} className={["arch-inspect", className].filter(Boolean).join(" ")} data-lite={lite ? "true" : "false"} data-reduced={reduced ? "true" : "false"}>
      <div className="arch-scrim" data-testid="architecture-lightbox-scrim" onClick={requestClose} />
      <div
        ref={cardRef}
        className="arch-flight"
        role="dialog"
        aria-modal="true"
        aria-label={t(diagram.asset.title)}
        data-phase={phase}
      >
        <div className="arch-flight-bar">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <p className="text-h4">{t(diagram.asset.title)}</p>
            {diagram.status && <StatusBadge status={diagram.status} />}
            <Badge>{t(diagram.asset.meta)}</Badge>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {zoomControls && (
              <div className="arch-zoom-controls" role="group" aria-label={t(carouselText.zoomHint)}>
                <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })} aria-label={t(carouselText.zoomOut)} disabled={view.scale <= 1} onClick={() => zoomBy(1 / 1.5)}>
                  <Minus aria-hidden="true" />
                </button>
                <span className="arch-zoom-level text-machine" aria-live="polite" data-testid="zoom-level">
                  {Math.round(view.scale * 100)}%
                </span>
                <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })} aria-label={t(carouselText.zoomIn)} disabled={view.scale >= 4} onClick={() => zoomBy(1.5)}>
                  <Plus aria-hidden="true" />
                </button>
                <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })} aria-label={t(carouselText.zoomReset)} disabled={view.scale <= 1} onClick={() => setView({ scale: 1, x: 0, y: 0 })}>
                  <RotateCcw aria-hidden="true" />
                </button>
              </div>
            )}
            <button type="button" className={buttonVariants({ variant: "secondary", size: "sm" })} onClick={requestClose} data-autofocus>
              <X aria-hidden="true" />
              {t(ui.close)}
            </button>
          </div>
        </div>
        <div
          className="arch-zoom preview-guard"
          data-preview-guard="true"
          onContextMenu={blockPreviewGesture}
          onDragStart={blockPreviewGesture}
          onPointerDown={onZoomPointerDown}
          onPointerMove={onZoomPointerMove}
          onPointerUp={onZoomPointerUp}
          onPointerCancel={onZoomPointerUp}
          onDoubleClick={() => setView({ scale: 1, x: 0, y: 0 })}
        >
          <img
            src={src}
            alt={t(diagram.asset.title)}
            draggable={false}
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          />
        </div>
        <div className="arch-flight-copy space-y-1">
          <p className="text-sm text-muted-foreground">{t(diagram.asset.description)}</p>
          <p className="text-small text-muted-foreground">{diagram.copy}</p>
        </div>
        <AssetActions asset={diagram.asset} className="shrink-0" />
        <div className="arch-flight-foot">
          <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })} onClick={() => onStep(-1)}>
            {t(ui.previousDiagram)}
          </button>
          {position && (
            <p className="text-machine" aria-live="polite">
              <span aria-hidden="true">
                {pad(position.n)} / {pad(position.count)}
              </span>
              <span className="sr-only">{positionName(position.n, position.count, language)}</span>
            </p>
          )}
          <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })} onClick={() => onStep(1)}>
            {t(ui.nextDiagram)}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
