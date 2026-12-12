import { l10n, type PortfolioLanguage } from "~/i18n/l10n";

/**
 * Short interface copy: navigation chrome, buttons, dialogs, and section frames.
 * Long-form project and document copy lives next to its data.
 * Proper nouns (NexusOS, Ghost Protocol, GitHub, PDF) stay unchanged.
 */
export const ui = {
  documentTitle: l10n(
    "Waley El-Nagdi | Backend & Systems Engineer: Secure SaaS, APIs, Architecture & DevOps",
    "Waley El-Nagdi | Backend- & Systems-Engineer: sichere SaaS, APIs, Architektur & DevOps",
    "Waley El-Nagdi | Ingénieur backend et systèmes : SaaS sécurisés, API, architecture et DevOps",
  ),
  documentDescription: l10n(
    "Backend & Systems Engineer at Applify GmbH, Austria. Secure SaaS backends, APIs, PostgreSQL migrations, release engineering and production readiness. Case studies: DispoMonster, NexusOS, Ghost Protocol.",
    "Backend- & Systems-Engineer bei der Applify GmbH, Österreich. Sichere SaaS-Backends, APIs, PostgreSQL-Migrationen, Release-Engineering und Produktionsreife. Fallstudien: DispoMonster, NexusOS, Ghost Protocol.",
    "Ingénieur backend et systèmes chez Applify GmbH, Autriche. Backends SaaS sécurisés, API, migrations PostgreSQL, ingénierie de livraison et préparation à la production. Études de cas : DispoMonster, NexusOS, Ghost Protocol.",
  ),
  languageGroup: l10n("Language", "Sprache", "Langue"),
  portfolioSections: l10n("Portfolio sections", "Portfolio-Abschnitte", "Sections du portfolio"),
  replayStarEntry: l10n("Replay star entry", "Einstieg erneut abspielen", "Rejouer l'entrée"),
  /* Entrance screen (StarEntry + EntranceConstellation). Applify GmbH is the
     current position; ETAS High-Tech Systems GmbH carries its company name
     only, with no stated role; NexusOS and Ghost Protocol are the owner's own
     projects. */
  entranceRole: l10n("Backend & Systems Engineer", "Backend- & Systems-Engineer", "Ingénieur backend & systèmes"),
  entranceFocus: l10n(
    "Secure SaaS · APIs · System Architecture · DevOps",
    "Sichere SaaS · APIs · Systemarchitektur · DevOps",
    "SaaS sécurisé · API · Architecture système · DevOps",
  ),
  entranceCta: l10n("Explore my work", "Meine Arbeit ansehen", "Découvrir mon travail"),
  entranceAffiliations: l10n("Professional affiliations", "Berufliche Zugehörigkeiten", "Affiliations professionnelles"),
  entranceProjects: l10n(
    "Independent engineering projects",
    "Eigene Engineering-Projekte",
    "Projets d'ingénierie indépendants",
  ),
  entranceApplifyRole: l10n("Current position", "Aktuelle Position", "Poste actuel"),
  entranceApplifyAlt: l10n("Applify GmbH logo", "Logo der Applify GmbH", "Logo d'Applify GmbH"),
  entranceEtasAlt: l10n(
    "ETAS High-Tech Systems GmbH logo",
    "Logo der ETAS High-Tech Systems GmbH",
    "Logo d'ETAS High-Tech Systems GmbH",
  ),
  entranceNexusAlt: l10n("NexusOS logo", "NexusOS-Logo", "Logo de NexusOS"),
  entranceGhostAlt: l10n("Ghost Protocol logo", "Ghost-Protocol-Logo", "Logo de Ghost Protocol"),
  builtOnDesignSystemLong: l10n(
    "Built on the NexusOS design system: tokens, SpaceField and Starfield compiled from the NexusOS frontend",
    "Auf dem NexusOS-Designsystem aufgebaut: Tokens, SpaceField und Starfield aus dem NexusOS-Frontend übernommen",
    "Construit sur le design system NexusOS : jetons, SpaceField et Starfield repris du frontend NexusOS",
  ),
  portfolioBadge: l10n(
    "Freelance portfolio",
    "Freelance-Portfolio",
    "Portfolio freelance",
  ),
  exploreNexus: l10n(
    "See selected work",
    "Ausgewählte Projekte",
    "Voir les projets",
  ),
  nexusLibraryCta: l10n("NexusOS library", "NexusOS-Bibliothek", "Bibliothèque NexusOS"),
  figuresCaption: l10n(
    "Examples from selected work",
    "Beispiele aus meinen Projekten",
    "Exemples tirés de mes projets",
  ),
  openFullResolution: l10n("Open in Full Resolution", "In voller Auflösung öffnen", "Ouvrir en pleine résolution"),
  viewPdf: l10n("View PDF", "PDF ansehen", "Voir le PDF"),
  download: l10n("Download", "Herunterladen", "Télécharger"),
  close: l10n("Close", "Schließen", "Fermer"),
  requestByEmail: l10n("Request by email", "Per E-Mail anfragen", "Demander par e-mail"),
  requestSubject: l10n("Request", "Anfrage", "Demande"),
  availableOnRequest: l10n("Available on request", "Auf Anfrage verfügbar", "Disponible sur demande"),
  onRequest: l10n("On request", "Auf Anfrage", "Sur demande"),
  firstPage: l10n("first page", "erste Seite", "première page"),
  inspect: l10n("Inspect", "Ansehen", "Examiner"),
  previous: l10n("Previous", "Zurück", "Précédent"),
  next: l10n("Next", "Weiter", "Suivant"),
  previousDiagram: l10n("Previous diagram", "Vorheriges Diagramm", "Diagramme précédent"),
  nextDiagram: l10n("Next diagram", "Nächstes Diagramm", "Diagramme suivant"),
  library: l10n("Library", "Bibliothek", "Bibliothèque"),
  libraryLocation: l10n("Library location", "Ort in der Bibliothek", "Emplacement dans la bibliothèque"),
  backToLibrary: l10n("Back to library", "Zurück zur Bibliothek", "Retour à la bibliothèque"),
  item: l10n("item", "Element", "élément"),
  items: l10n("items", "Elemente", "éléments"),
  file: l10n("file", "Datei", "fichier"),
  files: l10n("files", "Dateien", "fichiers"),
  documents: l10n("Documents", "Dokumente", "Documents"),
  images: l10n("Images", "Bilder", "Images"),
  companyUrl: l10n("Workspace ID (needed to sign in):", "Workspace-ID (für die Anmeldung):", "Identifiant d’espace de travail (requis pour se connecter) :"),
  copyEmail: l10n("Copy Email", "E-Mail kopieren", "Copier l'e-mail"),
  copyPassword: l10n("Copy Password", "Passwort kopieren", "Copier le mot de passe"),
  copied: l10n("Copied", "Kopiert", "Copié"),
  copyFailed: l10n("Copy failed", "Kopieren fehlgeschlagen", "Échec de la copie"),
  demoEmail: l10n("Demo email:", "Demo-E-Mail:", "E-mail de démo :"),
  demoPassword: l10n("Demo password:", "Demo-Passwort:", "Mot de passe de démo :"),
  github: l10n("GitHub", "GitHub", "GitHub"),
  email: l10n("Email", "E-Mail", "E-mail"),
  phone: l10n("Phone", "Telefon", "Téléphone"),
  liveApp: l10n("Live app", "Live-Anwendung", "Application en ligne"),
  location: l10n("Location", "Standort", "Lieu"),
  discussProject: l10n("Discuss your project", "Projekt besprechen", "Parlons de votre projet"),
  getInTouch: l10n(
    "Email me about your project",
    "Projekt per E-Mail besprechen",
    "Parlons de votre projet par e-mail",
  ),
  contactSubtitle: l10n(
    "Have an existing app, a broken integration, or a release coming up? Tell me what you need working, what’s happening today, and when you need the fix. If we connected on Upwork, reply in our proposal conversation.",
    "Sie haben eine bestehende Anwendung, eine fehlerhafte Integration oder ein anstehendes Release? Schreiben Sie mir, was funktionieren soll, was aktuell passiert und bis wann Sie eine Lösung brauchen. Wenn wir über Upwork Kontakt haben, antworten Sie dort in unserem Gespräch.",
    "Vous avez une application existante, une intégration défaillante ou une mise en production à venir ? Dites-moi ce qui doit fonctionner, ce qui se passe actuellement et votre échéance. Si nous avons échangé sur Upwork, répondez dans notre conversation.",
  ),
  role: l10n("Role", "Rolle", "Rôle"),
  stack: l10n("Stack", "Technologien", "Technologies"),
  screenshots: l10n("App screenshots", "Screenshots der Anwendung", "Captures de l’application"),
  technicalExplanation: l10n("Technical explanation", "Technische Erläuterung", "Explication technique"),
  implemented: l10n("Implemented", "Umgesetzt", "Implémenté"),
  partial: l10n("Partial", "Teilweise", "Partiel"),
  future: l10n("Future", "Geplant", "À venir"),
  decisions: l10n("Decisions", "Entscheidungen", "Décisions"),
  statusPrecise: l10n("Status: stated precisely", "Status: genau benannt", "État : formulé avec précision"),
  caseStudy: l10n("Case study", "Fallstudie", "Étude de cas"),
  githubProfile: l10n("GitHub profile", "GitHub-Profil", "Profil GitHub"),
  liveAppSignIn: l10n("Live app · sign in", "Live-Anwendung · anmelden", "Application en ligne · connexion"),
  openDemo: l10n("Open Demo", "Demo öffnen", "Ouvrir la démo"),
  featuredSubtitle: l10n(
    "Featured project · multi-tenant business platform",
    "Leitprojekt · mandantenfähige Business-Plattform",
    "Projet phare · plateforme métier multi-tenant",
  ),
  ghostSubtitle: l10n(
    "Cybersecurity learning platform · profile, live web client, and public documentation.",
    "Lernplattform für Cybersicherheit · Profil, Live-Webclient und öffentliche Dokumentation.",
    "Plateforme d'apprentissage en cybersécurité · profil, client web en ligne et documentation publique.",
  ),
  ghostStatus: l10n(
    "In progress. The web client is deployed. Password reset, signed public desktop builds and conflict-safe multi-device sync are not.",
    "In Entwicklung. Der Webclient ist bereitgestellt. Passwort-Zurücksetzen, signierte öffentliche Desktop-Builds und konfliktsichere Synchronisation über mehrere Geräte sind es nicht.",
    "En cours. Le client web est déployé. La réinitialisation du mot de passe, les builds bureau publics signés et une synchronisation multi-appareils sans conflit ne le sont pas.",
  ),
  ghostLibraryHolds: l10n(
    " holds the complete image set, including interface shots 01–12.",
    " enthält die vollständige Bildersammlung, einschließlich der Interface-Aufnahmen 01–12.",
    " contient l'ensemble complet des images, y compris les captures d'interface 01–12.",
  ),
  openDoc: l10n("Open", "Öffnen", "Ouvrir"),
  otherProjectsSubtitle: l10n(
    "Backend changes, release checks, and tools that make manual work easier.",
    "Backend-Änderungen, Release-Prüfungen und Werkzeuge für manuelle Abläufe.",
    "Modifications backend, vérifications de mise en production et outils qui simplifient les tâches manuelles.",
  ),
  demosTitle: l10n("Live demos & access", "Live-Demos und Zugang", "Démos en ligne et accès"),
  demosSubtitle: l10n(
    "Verified destinations for the live NexusOS application and the Ghost Protocol web client.",
    "Geprüfte Ziele für die laufende NexusOS-Anwendung und den Ghost-Protocol-Webclient.",
    "Destinations vérifiées pour l'application NexusOS en ligne et le client web Ghost Protocol.",
  ),
  academicYear: l10n("Année universitaire", "Année universitaire", "Année universitaire"),
  awarded: l10n("Awarded", "Verliehen am", "Décerné le"),
  awardedDate: l10n("30 June 2020", "30. Juni 2020", "30 juin 2020"),
  cvWording: l10n("CV wording", "Wortlaut im Lebenslauf", "Formulation du CV"),
  fromTheCv: l10n("(from the CV)", "(laut Lebenslauf)", "(selon le CV)"),
  architectureSubtitle: l10n(
    "Diagrams derived from the implemented NexusOS codebase. Click to inspect at full size.",
    "Diagramme aus der umgesetzten NexusOS-Codebasis. Zum Prüfen in voller Größe anklicken.",
    "Diagrammes issus de la base de code NexusOS implémentée. Cliquez pour les examiner en grand format.",
  ),
  ghostArchitectureSubtitle: l10n(
    "Architecture diagrams for Ghost Protocol. Click to inspect at full resolution.",
    "Architekturdiagramme für Ghost Protocol. Zum Prüfen in voller Auflösung anklicken.",
    "Diagrammes d'architecture de Ghost Protocol. Cliquez pour les examiner en pleine résolution.",
  ),
  ghostWorkflowSubtitle: l10n(
    "How Ghost Protocol was built, and which phases are still ahead.",
    "Wie Ghost Protocol entstanden ist und welche Phasen noch bevorstehen.",
    "Comment Ghost Protocol a été construit, et quelles phases restent à venir.",
  ),
  ghostWorkflowNote: l10n(
    "The engineering case study and the development roadmap. A roadmap is not a claim that later phases are operational.",
    "Die technische Fallstudie und die Entwicklungs-Roadmap. Eine Roadmap ist kein Beleg, dass spätere Phasen betriebsbereit sind.",
    "L'étude de cas d'ingénierie et la feuille de route. Une feuille de route ne prouve pas que les phases suivantes sont opérationnelles.",
  ),
  nexusLibrarySubtitle: l10n(
    "Screenshots, architecture and project documents open from folders. The case study stays as three previews.",
    "Screenshots, Architektur und Projektdokumente öffnen sich aus Ordnern. Die Fallstudie bleibt als drei Vorschauen.",
    "Captures, architecture et documents de projet s'ouvrent depuis des dossiers. L'étude de cas reste en trois aperçus.",
  ),
  ghostLibrarySubtitle: l10n(
    "Architecture, workflow and product images open from folders. The architecture and workflow carousels stay in their own sections.",
    "Architektur, Arbeitsablauf und Produktbilder öffnen sich aus Ordnern. Die Karusselle für Architektur und Arbeitsablauf bleiben in ihren eigenen Abschnitten.",
    "Architecture, processus et images produit s'ouvrent depuis des dossiers. Les carrousels d'architecture et de processus restent dans leurs sections.",
  ),
  architectureLabel: l10n("Architecture", "Architektur", "Architecture"),
  securityLabel: l10n("Security", "Sicherheit", "Sécurité"),
  multiTenancyLabel: l10n("Multi-tenancy", "Mandantenfähigkeit", "Multi-tenant"),
  workflowLabel: l10n("Workflow", "Arbeitsablauf", "Processus"),
  webClient: l10n("Web client", "Webclient", "Client web"),
  ghostPanelOperations: l10n(
    "Operations panel of the deployed web client: mission progress, rank, and the mission list.",
    "Operations-Panel des bereitgestellten Webclients: Missionsfortschritt, Rang und die Missionsliste.",
    "Panneau Operations du client web déployé : progression des missions, rang et liste des missions.",
  ),
  controlArchitecture: l10n("architecture diagram", "Architekturdiagramm", "diagramme d'architecture"),
  controlGhostShot: l10n("Ghost Protocol screenshot", "Ghost-Protocol-Screenshot", "capture Ghost Protocol"),
  controlGhostArchitecture: l10n(
    "Ghost Protocol architecture diagram",
    "Ghost-Protocol-Architekturdiagramm",
    "diagramme d'architecture Ghost Protocol",
  ),
  controlGhostWorkflow: l10n(
    "Ghost Protocol workflow diagram",
    "Ghost-Protocol-Arbeitsablaufdiagramm",
    "diagramme de processus Ghost Protocol",
  ),
  relationshipToTransparency: l10n(
    "Relationship to transparency",
    "Bezug zur Transparenz",
    "Lien avec la transparence",
  ),
  developmentCycle: l10n("Development Cycle", "Entwicklungszyklus", "Cycle de développement"),
  technologyStack: l10n("Technology Stack", "Technologie", "Pile technologique"),
  nexusDemoHeading: l10n(
    "NexusOS — Live application",
    "NexusOS — Live-Anwendung",
    "NexusOS — Application en ligne",
  ),
  ghostDemoHeading: l10n(
    "Ghost Protocol — Web demo",
    "Ghost Protocol — Web-Demo",
    "Ghost Protocol — Démo web",
  ),
  liveApplication: l10n("Live application", "Live-Anwendung", "Application en ligne"),
  openLiveApplicationLabel: l10n("Open live application:", "Live-Anwendung öffnen:", "Ouvrir l'application en ligne :"),
  openLiveApplication: l10n("Open live application", "Live-Anwendung öffnen", "Ouvrir l'application en ligne"),
  projectDemo: l10n("Project demo:", "Projektdemo:", "Démo du projet :"),
  openGhostDemo: l10n("Open Ghost Protocol Demo", "Ghost-Protocol-Demo öffnen", "Ouvrir la démo Ghost Protocol"),
  frontend: l10n("Frontend", "Frontend", "Frontend"),
  backend: l10n("Backend", "Backend", "Backend"),
  data: l10n("Data", "Daten", "Données"),
  infraTests: l10n("Infra & tests", "Infrastruktur und Tests", "Infra et tests"),
} as const;

/** Accessible name "Previous {control}" / "Vorheriges {control}". English stays "Previous {control}". */
function assertLanguage(language: PortfolioLanguage): PortfolioLanguage {
  if (language === "en" || language === "de" || language === "fr") return language;
  throw new Error(`Missing ${String(language)} translation`);
}

export function previousControlName(control: string, language: PortfolioLanguage) {
  const active = assertLanguage(language);
  if (active === "en") return `Previous ${control}`;
  if (active === "de") return `Vorheriges ${control}`;
  return `Précédent : ${control}`;
}

export function nextControlName(control: string, language: PortfolioLanguage) {
  const active = assertLanguage(language);
  if (active === "en") return `Next ${control}`;
  if (active === "de") return `Nächstes ${control}`;
  return `Suivant : ${control}`;
}

export function openDocName(title: string, language: PortfolioLanguage) {
  const active = assertLanguage(language);
  if (active === "en") return `Open ${title}`;
  if (active === "de") return `${title} öffnen`;
  return `Ouvrir ${title}`;
}

export function inspectName(title: string, language: PortfolioLanguage) {
  const active = assertLanguage(language);
  if (active === "en") return `Inspect ${title}`;
  if (active === "de") return `${title} ansehen`;
  return `Examiner ${title}`;
}

export function copyForName(kind: "email" | "password", project: string, language: PortfolioLanguage) {
  const active = assertLanguage(language);
  if (active === "en") return `${kind === "email" ? "Copy Email" : "Copy Password"} for ${project}`;
  if (active === "de") return `${kind === "email" ? "E-Mail" : "Passwort"} für ${project} kopieren`;
  return kind === "email" ? `Copier l'e-mail pour ${project}` : `Copier le mot de passe pour ${project}`;
}
