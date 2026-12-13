/**
 * Upwork-safe view: open the portfolio with `?view=upwork` and every direct
 * contact channel (email, phone, mailto buttons, social profiles) is hidden for
 * the rest of the browser session (removing the parameter does not undo it), so the link can be shared before an Upwork contract starts.
 * Work samples, GitHub and live project links stay visible.
 */
import { l10n } from "~/i18n/l10n";

const KEY = "portfolio:view";

export function isUpworkView(): boolean {
  // The work build is always the Upwork-safe view, on any host.
  if (__PORTFOLIO_WORK_BUILD__) return true;
  if (typeof window === "undefined") return false;
  try {
    // The dedicated Upwork hosts are always the Upwork-safe view.
    if (/^work\.|-work\.vercel\.app$/.test(window.location.hostname)) return true;
    const view = new URLSearchParams(window.location.search).get("view");
    if (view === "upwork") {
      window.sessionStorage.setItem(KEY, "upwork");
      return true;
    }
    return window.sessionStorage.getItem(KEY) === "upwork";
  } catch {
    return false;
  }
}

export const upworkContact = l10n(
  "Let’s talk on Upwork: send me a message or an invitation there, and I reply with how I would approach your project.",
  "Sprechen wir auf Upwork: Schicken Sie mir dort eine Nachricht oder Einladung, und ich antworte mit meinem Lösungsansatz für Ihr Projekt.",
  "Échangeons sur Upwork : envoyez-moi un message ou une invitation, et je vous réponds avec mon approche pour votre projet.",
);

export const upworkCta = l10n("Message me on Upwork", "Nachricht auf Upwork senden", "M’écrire sur Upwork");
