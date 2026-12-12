/**
 * Public demo access the owner explicitly supplied for the live demos
 * section. These values are rendered on the page. They are not inferred.
 */
import { l10n } from "~/i18n/l10n";

/**
 * Demo sign-in is published on purpose, but paused while both demo backends
 * are unavailable (12 Dec 2026: NexusOS database down, Ghost Protocol API host
 * unbound). Set to true once the backends are restored and dedicated demo
 * accounts exist; the cards then show email, password and copy buttons again.
 */
export const DEMO_SIGN_IN_AVAILABLE: boolean = false;

export const demoSignInPaused = l10n(
  "Demo sign-in is paused while the demo backend is being moved. The walkthrough video and screenshots show the application in the meantime.",
  "Die Demo-Anmeldung ist pausiert, während das Demo-Backend umzieht. Bis dahin zeigen das Rundgangsvideo und die Screenshots die Anwendung.",
  "La connexion à la démo est suspendue pendant la migration du backend de démonstration. En attendant, la vidéo et les captures montrent l’application.",
);

export const demoAccessPausedNote = l10n(
  "Live demo sign-in is temporarily paused. Each project’s walkthrough video shows the full flow.",
  "Die Anmeldung in den Live-Demos ist vorübergehend pausiert. Das Rundgangsvideo jedes Projekts zeigt den vollständigen Ablauf.",
  "La connexion aux démos en ligne est temporairement suspendue. La vidéo de chaque projet montre le parcours complet.",
);

export const DEMO_ACCESS_NOTE =
  "Demo access credentials are provided above for both NexusOS and Ghost Protocol. Open the corresponding live demo and use the listed email and password to sign in.";

export const demoAccessNote = l10n(
  DEMO_ACCESS_NOTE,
  "Die Demo-Zugangsdaten stehen oben für NexusOS und Ghost Protocol. Öffnen Sie die passende Live-Demo und melden Sie sich mit der angegebenen E-Mail und dem Passwort an.",
  "Les identifiants de démonstration figurent ci-dessus pour NexusOS et Ghost Protocol. Ouvrez la démo en ligne correspondante et connectez-vous avec l'e-mail et le mot de passe indiqués.",
);

/** Live application control. Distinct from the sign-in path at profile.liveApp. */
export const nexusLiveApplication = "https://nexuops.com";

/** NexusOS application repository. The portfolio repo is a different URL. */
export const nexusGithub = "https://github.com/waley7337/NexusOS";

export const nexusDemoAccount = {
  email: "waleyelnagdi7@gmail.com",
  password: "COMPANYcomp170106@",
};

export const ghostDemoAccount = {
  email: "nagdi9697@gmail.com",
  password: "COMPcomp170106@",
};
