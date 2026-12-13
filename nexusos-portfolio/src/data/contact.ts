/**
 * Contact channels. The personal address is the primary contact for
 * independent and freelance projects; the two professional addresses belong
 * to the owner's affiliations and were confirmed for publication by the owner
 * (12 Dec 2026). The Upwork view (?view=upwork) hides every address.
 */
import { l10n, type L10n } from "~/i18n/l10n";
import { profile } from "~/data/profile";

export type Affiliation = {
  company: string;
  email: string;
  logo: string;
  /** Only stated where the owner confirmed the relationship. */
  role?: L10n<string>;
};

export const personalEmail = profile.email;

export const affiliations: Affiliation[] = [
  {
    company: "Applify GmbH",
    email: __PORTFOLIO_WORK_BUILD__ ? "" : "waley.elnagdi@applify.at",
    logo: "/brand/applify.png",
    role: l10n("Backend & Systems Engineer", "Backend- & Systems-Engineer", "Ingénieur backend & systèmes"),
  },
  {
    company: "ETAS High-Tech Systems GmbH",
    email: __PORTFOLIO_WORK_BUILD__ ? "" : "waley.elnagdi@etas.at",
    logo: "/brand/etas.png",
  },
];

export const contactLabels = {
  independentTitle: l10n("Independent projects & freelance", "Eigene Projekte & Freelance", "Projets indépendants & freelance"),
  independentNote: l10n(
    "Primary contact for new projects, consultations and freelance work.",
    "Hauptkontakt für neue Projekte, Beratungen und Freelance-Aufträge.",
    "Contact principal pour les nouveaux projets, les échanges techniques et les missions freelance.",
  ),
  personalEmail: l10n("Personal email", "Private E-Mail", "E-mail personnel"),
  affiliationsTitle: l10n("Professional affiliations", "Berufliche Zugehörigkeiten", "Affiliations professionnelles"),
  affiliationsNote: l10n(
    "For matters relating to these organizations. For independent projects, please use my personal email.",
    "Für Anliegen zu diesen Unternehmen. Für eigene Projekte nutzen Sie bitte meine private E-Mail.",
    "Pour les sujets liés à ces entreprises. Pour un projet indépendant, merci d’utiliser mon e-mail personnel.",
  ),
  copy: l10n("Copy", "Kopieren", "Copier"),
  copyAddress: (email: string) =>
    l10n(`Copy email address ${email}`, `E-Mail-Adresse ${email} kopieren`, `Copier l’adresse ${email}`),
  copied: l10n("Copied", "Kopiert", "Copié"),
  copyFailed: l10n("Copy failed", "Kopieren fehlgeschlagen", "Échec de la copie"),
  logoAlt: (company: string) => l10n(`${company} logo`, `Logo der ${company}`, `Logo de ${company}`),
};
