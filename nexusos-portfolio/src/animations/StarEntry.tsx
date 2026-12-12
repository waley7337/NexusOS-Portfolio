/**
 * StarEntry — the portfolio's first screen.
 *
 * An identity card (name first, then role and focus) in a quiet night sky,
 * with the owner's professional affiliations and independent projects
 * placed around it (EntranceConstellation). The register is deliberately
 * restrained: matte surfaces, hairline borders, one calm fade-in.
 *
 * The sky is the NexusOS SpaceField, mounted once in App, outside this
 * component; entrance-constellation.css dims it and drops its coloured light
 * volumes while it is behind this screen and during its exit (SpaceField is
 * mounted only for those two states in the portfolio). The exit sequence is
 * unchanged from NexusOS's LoginPage + AuthLayout pair:
 *
 *   mount     claim the space as "idle" unless a cinematic already owns it
 *   enter     armAuthEntry() → the card recedes (data-auth-stage="leaving")
 *   +380ms    swap to the portfolio (App sets the session flag)
 *   unmount   put the space away unless the cinematic owns it
 *
 * Under reduced motion the swap is immediate.
 */
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { CINEMATIC_CARD_EXIT_MS, prefersReducedMotion } from "@/lib/auth-cinematic";
import { useUiStore } from "@/stores/ui";
import { profile } from "~/data/profile";
import { usePick } from "~/i18n/language";
import { ui } from "~/i18n/ui";
import { EntranceConstellation } from "~/animations/EntranceConstellation";
import "~/animations/entrance-constellation.css";

export function StarEntry({ onEnter }: { onEnter: () => void }) {
  const t = usePick();
  const immersing = useUiStore((s) => s.isAuthEntryActive);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const { setSpaceStage } = useUiStore.getState();
    if (useUiStore.getState().spaceStage !== "travel") setSpaceStage("idle");
    return () => {
      window.clearTimeout(timer.current);
      if (!useUiStore.getState().isAuthEntryActive) setSpaceStage("off");
    };
  }, []);

  const enter = () => {
    if (useUiStore.getState().isAuthEntryActive) return;
    useUiStore.getState().armAuthEntry();
    if (prefersReducedMotion()) {
      onEnter();
      return;
    }
    timer.current = window.setTimeout(onEnter, CINEMATIC_CARD_EXIT_MS);
  };

  return (
    <main
      className="dark auth-shell auth-page auth-world star-entry-world"
      data-auth-stage={immersing ? "leaving" : "idle"}
      data-testid="star-entry"
    >
      <EntranceConstellation>
        <div className="auth-panel">
          <div className="se-card">
            <h1 className="se-card__name">{profile.name}</h1>
            <p className="se-card__role">{t(ui.entranceRole)}</p>
            <p className="se-card__focus">
              {t(ui.entranceFocus)
                .split(" · ")
                .map((item, i) => (
                  <span key={item}>
                    {i > 0 ? <span className="se-card__sep"> · </span> : null}
                    <span className="se-card__focus-item">{item}</span>
                  </span>
                ))}
            </p>
            <hr className="se-card__rule" />
            <p className="se-card__intro">{t(profile.availability)}</p>
            <button type="button" className="se-cta" onClick={enter} disabled={immersing}>
              <span>{t(ui.entranceCta)}</span>
              <ArrowRight className="se-cta__arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </EntranceConstellation>
    </main>
  );
}
