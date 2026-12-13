/**
 * Profile facts. Positioning copy lives in positioning.ts. Educational
 * background is deliberately not part of the public profile.
 */
import { l10n } from "~/i18n/l10n";

export const profile = {
  name: "Waley El-Nagdi",
  role: l10n(
    "Backend & Systems Engineer · Applify GmbH",
    "Backend- & Systems-Engineer · Applify GmbH",
    "Ingénieur backend et systèmes · Applify GmbH",
  ),
  focus: l10n(
    "Secure SaaS, APIs, Architecture & DevOps",
    "Sichere SaaS, APIs, Architektur & DevOps",
    "SaaS sécurisés, API, architecture et DevOps",
  ),
  pitch: l10n(
    "I engineer the parts of a product that must not fail: data integrity, access control, database migrations and releases you can undo.",
    "Ich entwickle die Teile eines Produkts, die nicht ausfallen dürfen: Datenintegrität, Zugriffskontrolle, Datenbankmigrationen und Releases, die sich zurücknehmen lassen.",
    "Je conçois ce qui ne doit pas tomber en panne dans un produit : intégrité des données, contrôle d’accès, migrations de base de données et livraisons réversibles.",
  ),
  location: l10n("St. Pölten, Austria", "St. Pölten, Österreich", "St. Pölten, Autriche"),
  availability: l10n(
    "Available for remote freelance projects alongside my position at Applify GmbH",
    "Neben meiner Position bei der Applify GmbH für freiberufliche Remote-Projekte verfügbar",
    "Disponible pour des missions freelance à distance, en parallèle de mon poste chez Applify GmbH",
  ),
  // Compiled out of the work (Upwork-safe) build; see vite.config.ts.
  email: __PORTFOLIO_WORK_BUILD__ ? "" : "waleyelnagdi7@gmail.com",
  github: "https://github.com/waley7337",
  phone: __PORTFOLIO_WORK_BUILD__ ? "" : "+43 676 5119613",
  liveApp: {
    url: "https://nexuops.com/login",
    host: "nexuops.com",
    note: l10n(
      "Opens the sign-in page of the live NexusOS app.",
      "Öffnet die Anmeldeseite der laufenden NexusOS-Anwendung.",
      "Ouvre la page de connexion de l'application NexusOS en ligne.",
    ),
  },
  /** NexusOS workspace identifier shown next to the demo sign-in. */
  companyPortfolioId: "el-nagdi-s-portfolio",
};
