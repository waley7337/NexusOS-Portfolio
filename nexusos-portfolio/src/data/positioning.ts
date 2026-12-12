/**
 * Professional positioning, services and conversion copy.
 *
 * Every claim maps to evidence: DispoMonster release and engineering records
 * (December 2026), the public NexusOS and Ghost Protocol repositories, and the
 * project data files. No testimonials, client logos, years of experience or
 * commercial results are stated, because none are on record.
 */
import { l10n, type L10n } from "~/i18n/l10n";

export const position = {
  title: l10n("Backend & Systems Engineer", "Backend- & Systems-Engineer", "Ingénieur backend et systèmes"),
  employer: "Applify GmbH",
  place: l10n("Austria", "Österreich", "Autriche"),
  positioning: l10n(
    "Backend Engineer | Secure SaaS, APIs, Architecture & DevOps",
    "Backend-Engineer | Sichere SaaS-Plattformen, APIs, Architektur & DevOps",
    "Ingénieur backend | SaaS sécurisés, API, architecture et DevOps",
  ),
};

export const hero = {
  eyebrow: l10n(
    "Backend & Systems Engineer at Applify GmbH, Austria",
    "Backend- & Systems-Engineer bei der Applify GmbH, Österreich",
    "Ingénieur backend et systèmes chez Applify GmbH, Autriche",
  ),
  headline: l10n(
    "Backends that protect your data, survive change and ship safely.",
    "Backends, die Ihre Daten schützen, Änderungen standhalten und sicher live gehen.",
    "Des backends qui protègent vos données, résistent au changement et passent en production sans risque.",
  ),
  intro: l10n(
    "I engineer secure SaaS backends, APIs and the release processes behind them. My focus is the part of a product that must not fail: data integrity, access control, complex business rules, database migrations and production readiness. Changes ship with automated tests and, when the schema changes, a migration plan and a rehearsed way back.",
    "Ich entwickle sichere SaaS-Backends, APIs und die Release-Prozesse dahinter. Mein Schwerpunkt ist der Teil eines Produkts, der nicht ausfallen darf: Datenintegrität, Zugriffskontrolle, komplexe Geschäftsregeln, Datenbankmigrationen und Produktionsreife. Änderungen gehen mit automatisierten Tests live und, wenn sich das Schema ändert, mit Migrationsplan und erprobtem Rückweg.",
    "Je conçois des backends SaaS sécurisés, des API et les processus de mise en production qui les accompagnent. Je me concentre sur ce qui ne doit pas tomber en panne : intégrité des données, contrôle d’accès, règles métier complexes, migrations de base de données et préparation à la production. Chaque modification part avec des tests automatisés et, lorsque le schéma change, un plan de migration et une voie de retour éprouvée.",
  ),
  current: l10n(
    "Currently engineering DispoMonster at Applify GmbH: a workforce scheduling and management platform in active development. Rust API, PostgreSQL, scheduling logic and release engineering.",
    "Aktuell arbeite ich bei der Applify GmbH an DispoMonster, einer Plattform für Personaleinsatzplanung in aktiver Entwicklung: Rust-API, PostgreSQL, Planungslogik und Release-Engineering.",
    "Je travaille actuellement chez Applify GmbH sur DispoMonster, une plateforme de planification et de gestion du personnel en cours de développement : API Rust, PostgreSQL, logique de planification et ingénierie de livraison.",
  ),
  primaryCta: l10n("Discuss your project", "Projekt besprechen", "Parlons de votre projet"),
  secondaryCta: l10n("Explore my technical work", "Technische Arbeit ansehen", "Découvrir mes réalisations"),
  proofCaption: l10n(
    "From DispoMonster release records, December 2026: checks that actually ran, not estimates.",
    "Aus den Release-Protokollen von DispoMonster, Dezember 2026: tatsächlich ausgeführte Prüfungen, keine Schätzungen.",
    "Issu des registres de mise en production de DispoMonster, décembre 2026 : des contrôles réellement exécutés, pas des estimations.",
  ),
};

export const proof: { value: string; label: L10n<string> }[] = [
  { value: "43 / 43", label: l10n("release-rehearsal gates passed on a stack restored from backup", "Prüfpunkte einer Release-Generalprobe auf einem aus dem Backup wiederhergestellten System bestanden", "contrôles de répétition validés sur un environnement restauré depuis une sauvegarde") },
  { value: "954 / 954", label: l10n("cycles in a four-hour soak test, zero API errors", "Zyklen im vierstündigen Dauertest, null API-Fehler", "cycles lors d’un test d’endurance de quatre heures, zéro erreur d’API") },
  { value: "40", label: l10n("PostgreSQL migrations in production, rollbacks guarded against data loss", "PostgreSQL-Migrationen in Produktion, Rollbacks gegen Datenverlust abgesichert", "migrations PostgreSQL en production, retours arrière protégés contre la perte de données") },
  { value: "3 / 3", label: l10n("production release checks passed on 12 December 2026", "Produktionsprüfungen am 12. Dezember 2026 bestanden", "contrôles de mise en production réussis le 12 décembre 2026") },
];

export type Service = { title: L10n<string>; outcome: L10n<string>; proof: { label: string; href: string }[] };

const dispo = { label: "DispoMonster", href: "#dispomonster" };
const dispoEng = { label: "DispoMonster", href: "#dispomonster-engineering" };
const nexus = { label: "NexusOS", href: "#nexusos" };
const nexusArch = { label: "NexusOS", href: "#architecture" };
const ghost = { label: "Ghost Protocol", href: "#ghost-protocol" };

export const servicesIntro = l10n(
  "Engagements I take on, each tied to the outcome it protects and to work you can inspect on this page.",
  "Aufgaben, die ich übernehme, jeweils mit dem Ergebnis, das sie absichern, und mit Arbeit, die Sie hier prüfen können.",
  "Les missions que je prends en charge, chacune liée au résultat qu’elle protège et à un travail vérifiable sur cette page.",
);

export const services: Service[] = [
  {
    title: l10n("Backend architecture & development", "Backend-Architektur & -Entwicklung", "Architecture et développement backend"),
    outcome: l10n(
      "Clear service boundaries and typed APIs that stay maintainable as your product and team grow.",
      "Klare Systemgrenzen und typisierte APIs, die wartbar bleiben, während Produkt und Team wachsen.",
      "Des frontières claires et des API typées qui restent maintenables à mesure que le produit et l’équipe grandissent.",
    ),
    proof: [dispoEng, nexusArch],
  },
  {
    title: l10n("SaaS & multi-tenant systems", "SaaS & mandantenfähige Systeme", "SaaS et systèmes multi-locataires"),
    outcome: l10n(
      "Tenant isolation enforced in application code and database keys, with remaining risks such as missing row-level security stated openly.",
      "Mandantentrennung in Anwendungscode und Datenbankschlüsseln, mit offen benannten Restrisiken wie fehlender Row-Level-Security.",
      "Une isolation des tenants imposée dans le code et par les clés de la base, avec les risques restants, comme l’absence de row-level security, clairement exposés.",
    ),
    proof: [nexus],
  },
  {
    title: l10n("Authentication & authorization", "Authentifizierung & Autorisierung", "Authentification et autorisations"),
    outcome: l10n(
      "Argon2 password hashing, rotating sessions and permissions re-checked on every request, so a revoked user loses access on the next request.",
      "Argon2-Hashing, rotierende Sitzungen und Berechtigungen, die bei jeder Anfrage neu geprüft werden: Ein entzogener Zugang endet mit der nächsten Anfrage.",
      "Hachage Argon2, sessions renouvelées et permissions revérifiées à chaque requête : un accès révoqué cesse dès la requête suivante.",
    ),
    proof: [nexus, ghost],
  },
  {
    title: l10n("REST APIs & integrations", "REST-APIs & Integrationen", "API REST et intégrations"),
    outcome: l10n(
      "Integrations that fail safely and are tested against local mock servers, so a partner outage fails visibly instead of silently corrupting data.",
      "Integrationen, die sicher scheitern und gegen lokale Mock-Server getestet sind, damit ein Ausfall beim Partner sichtbar scheitert, statt still Daten zu beschädigen.",
      "Des intégrations qui échouent proprement et sont testées contre des serveurs simulés : une panne chez un partenaire échoue de façon visible au lieu de corrompre les données en silence.",
    ),
    proof: [dispoEng],
  },
  {
    title: l10n("Stripe payment integration", "Stripe-Zahlungsintegration", "Intégration des paiements Stripe"),
    outcome: l10n(
      "Billing that stays closed until credentials, prices and webhooks are configured, so no customer is charged by a half-finished setup.",
      "Abrechnung, die geschlossen bleibt, bis Zugangsdaten, Preise und Webhooks eingerichtet sind. Kein Kunde wird von einem halbfertigen Setup belastet.",
      "Une facturation qui reste fermée tant que les identifiants, les prix et les webhooks ne sont pas configurés : aucun client n’est débité par une configuration inachevée.",
    ),
    proof: [nexus],
  },
  {
    title: l10n("Database architecture & migrations", "Datenbankarchitektur & Migrationen", "Architecture de données et migrations"),
    outcome: l10n(
      "Expand–contract migrations and guarded rollbacks that change the schema without losing existing information or blocking writes.",
      "Expand-Contract-Migrationen und abgesicherte Rollbacks, die das Schema ändern, ohne bestehende Daten zu verlieren oder Schreibzugriffe zu blockieren.",
      "Des migrations expand–contract et des retours arrière protégés qui font évoluer le schéma sans perdre de données ni bloquer les écritures.",
    ),
    proof: [dispoEng],
  },
  {
    title: l10n("Application security & technical reviews", "Anwendungssicherheit & technische Reviews", "Sécurité applicative et revues techniques"),
    outcome: l10n(
      "Findings ranked by risk, each with a fix and a regression test, plus an explicit list of what the system does not yet protect against.",
      "Befunde nach Risiko geordnet, jeweils mit Korrektur und Regressionstest, dazu eine klare Liste dessen, wogegen das System noch nicht schützt.",
      "Des constats classés par risque, chacun avec un correctif et un test de non-régression, et une liste claire de ce que le système ne couvre pas encore.",
    ),
    proof: [dispoEng, nexusArch],
  },
  {
    title: l10n("DevOps, CI/CD & deployment", "DevOps, CI/CD & Deployment", "DevOps, CI/CD et déploiement"),
    outcome: l10n(
      "Quality gates on every pull request and multi-architecture images tagged per commit, so the build that passed the checks is the build that ships.",
      "Qualitätsprüfungen bei jedem Pull Request und Multi-Architektur-Images je Commit: Ausgeliefert wird genau der Build, der die Prüfungen bestanden hat.",
      "Des contrôles qualité à chaque pull request et des images multi-architectures étiquetées par commit : c’est le build validé qui part en production.",
    ),
    proof: [dispoEng],
  },
  {
    title: l10n("Production-readiness assessments", "Bewertung der Produktionsreife", "Évaluation de la préparation à la production"),
    outcome: l10n(
      "Rehearsed releases, smoke and acceptance checks and a written list of residual risks, so you decide on go-live with the facts on the table.",
      "Geprobte Releases, Smoke- und Abnahmetests und eine schriftliche Liste der Restrisiken: Sie entscheiden über den Go-live auf Basis von Fakten.",
      "Des livraisons répétées, des smoke tests et une recette et une liste écrite des risques résiduels : vous décidez de la mise en ligne en connaissance de cause.",
    ),
    proof: [dispo],
  },
  {
    title: l10n("Complex debugging & system remediation", "Komplexes Debugging & Systemsanierung", "Débogage complexe et remédiation"),
    outcome: l10n(
      "I reproduce the failure, trace the request and the data through the system, fix the cause and add the test that would have caught it.",
      "Ich reproduziere den Fehler, verfolge Anfrage und Daten durch das System, behebe die Ursache und ergänze den Test, der ihn erkannt hätte.",
      "Je reproduis la panne, je suis la requête et les données à travers le système, je corrige la cause et j’ajoute le test qui l’aurait détectée.",
    ),
    proof: [dispoEng],
  },
];

export const servicesCta = l10n(
  "Not sure where your problem fits? Describe it in a few lines and I’ll tell you how I would approach it.",
  "Nicht sicher, wo Ihr Problem hingehört? Beschreiben Sie es in ein paar Sätzen, und ich sage Ihnen, wie ich es angehen würde.",
  "Vous ne savez pas dans quelle catégorie entre votre problème ? Décrivez-le en quelques lignes et je vous dirai comment je l’aborderais.",
);

export const consultationCta = l10n("Request a technical consultation", "Technische Beratung anfragen", "Demander un échange technique");

/** About: current position, own contribution vs. team work, and method. */
export const about = {
  positionHeading: l10n("Current position", "Aktuelle Position", "Poste actuel"),
  positionBody: l10n(
    "At Applify GmbH in Austria I work on DispoMonster, a workforce scheduling and management platform in active development. I am responsible for backend engineering and system architecture across the Rust API and PostgreSQL: the scheduling and availability engine, the database migration strategy, security and data integrity, automated testing, and release engineering from CI gates to production acceptance.",
    "Bei der Applify GmbH in Österreich arbeite ich an DispoMonster, einer Plattform für Personaleinsatzplanung in aktiver Entwicklung. Ich verantworte Backend-Engineering und Systemarchitektur für Rust-API und PostgreSQL: die Planungs- und Verfügbarkeitslogik, die Migrationsstrategie, Sicherheit und Datenintegrität, automatisierte Tests sowie das Release-Engineering von den CI-Prüfungen bis zur Produktionsabnahme.",
    "Chez Applify GmbH, en Autriche, je travaille sur DispoMonster, une plateforme de planification et de gestion du personnel en cours de développement. Je suis responsable de l’ingénierie backend et de l’architecture autour de l’API Rust et de PostgreSQL : moteur de planification et de disponibilité, stratégie de migration, sécurité et intégrité des données, tests automatisés et ingénierie des mises en production, des contrôles CI jusqu’à la recette en production.",
  ),
  teamBody: l10n(
    "DispoMonster is a team effort. The initial scaffold and the first CI/CD setup came from a colleague, and product and legal decisions belong to the stakeholders. What this portfolio describes is my own contribution: the large majority of the backend, migration and release work in the project history is mine.",
    "DispoMonster ist Teamarbeit. Das erste Grundgerüst und die erste CI/CD-Einrichtung stammen von einem Kollegen; Produkt- und Rechtsentscheidungen liegen bei den Stakeholdern. Dieses Portfolio beschreibt meinen eigenen Beitrag: Der Großteil der Backend-, Migrations- und Release-Arbeit in der Projekthistorie stammt von mir.",
    "DispoMonster est un travail d’équipe. La structure initiale et la première chaîne CI/CD viennent d’un collègue, et les décisions produit et juridiques appartiennent aux parties prenantes. Ce portfolio décrit ma propre contribution : l’essentiel du travail backend, migrations et mises en production dans l’historique du projet est le mien.",
  ),
  methodHeading: l10n("How I work", "Wie ich arbeite", "Ma méthode"),
  method: [
    l10n(
      "Understand the risk first. I trace how requests and data actually move through the system before I change it.",
      "Zuerst das Risiko verstehen. Ich verfolge, wie Anfragen und Daten tatsächlich durch das System laufen, bevor ich etwas ändere.",
      "Comprendre le risque d’abord. Je suis le parcours réel des requêtes et des données avant de modifier le système.",
    ),
    l10n(
      "Decide with trade-offs on the table. Each design decision records the alternative and why it was rejected.",
      "Mit offengelegten Abwägungen entscheiden. Jede Designentscheidung hält die Alternative fest und warum sie verworfen wurde.",
      "Décider en exposant les compromis. Chaque décision de conception consigne l’alternative et la raison de son rejet.",
    ),
    l10n(
      "Verify with executed evidence. A change is done when tests, rehearsals and acceptance checks have run, not when the code compiles.",
      "Mit tatsächlich ausgeführten Prüfungen belegen. Eine Änderung ist fertig, wenn Tests, Proben und Abnahmen gelaufen sind, nicht wenn der Code kompiliert.",
      "Vérifier par des contrôles réellement exécutés. Une modification est terminée quand les tests, répétitions et recettes ont tourné, pas quand le code compile.",
    ),
    l10n(
      "Report status honestly. You get what works, what was verified and what is still open, including gaps such as missing backups or monitoring.",
      "Ehrlich berichten. Sie erfahren, was funktioniert, was geprüft ist und was offen bleibt, einschließlich Lücken wie fehlender Backups oder fehlenden Monitorings.",
      "Rendre compte honnêtement. Vous savez ce qui fonctionne, ce qui est vérifié et ce qui reste ouvert, y compris les lacunes comme l’absence de sauvegardes ou de supervision.",
    ),
  ],
  toolsHeading: l10n("Tools and accountability", "Werkzeuge und Verantwortung", "Outils et responsabilité"),
  tools: l10n(
    "I use AI coding agents as tools under my direction. I make the architecture and design decisions, review what they produce, and accept nothing without executed tests and release evidence.",
    "Ich setze KI-Coding-Agenten als Werkzeuge unter meiner Leitung ein. Architektur- und Designentscheidungen treffe ich selbst, ich prüfe ihre Ergebnisse und übernehme nichts ohne ausgeführte Tests und Release-Nachweise.",
    "J’utilise des agents de code IA comme outils, sous ma direction. Je prends les décisions d’architecture et de conception, je relis leur production et je n’accepte rien sans tests réellement exécutés ni preuves de mise en production.",
  ),
};

export const contactCopy = {
  heading: l10n("Let’s solve your backend challenges", "Lösen wir Ihre Backend-Herausforderungen", "Résolvons vos défis backend"),
  body: l10n(
    "Tell me what needs to work, what happens today and when you need it. A few lines are enough; I reply with how I would approach it and what I would check first.",
    "Schreiben Sie mir, was funktionieren soll, was heute passiert und bis wann Sie es brauchen. Ein paar Zeilen genügen; ich antworte mit meinem Lösungsansatz und dem, was ich zuerst prüfen würde.",
    "Dites-moi ce qui doit fonctionner, ce qui se passe aujourd’hui et pour quand vous en avez besoin. Quelques lignes suffisent ; je vous réponds avec mon approche et ce que je vérifierais en premier.",
  ),
  subject: l10n("Project inquiry", "Projektanfrage", "Demande de projet"),
  consultationSubject: l10n("Technical consultation", "Technische Beratung", "Échange technique"),
  upwork: l10n(
    "If we connected on Upwork, reply in our proposal conversation.",
    "Wenn wir über Upwork in Kontakt sind, antworten Sie gern direkt im Nachrichtenverlauf zum Angebot.",
    "Si nous sommes en contact via Upwork, répondez directement dans la conversation de la proposition.",
  ),
  cv: l10n("CV available on request.", "Lebenslauf auf Anfrage.", "CV sur demande."),
};

/** One consistent "at a glance" block per case study. */
export type CaseStudyGlance = {
  problem: L10n<string>;
  role: L10n<string>;
  value: L10n<string>;
};

export const glanceLabels = {
  heading: l10n("Case study at a glance", "Fallstudie im Überblick", "L’étude de cas en bref"),
  problem: l10n("Business problem", "Ausgangslage", "Problème métier"),
  role: l10n("My role", "Meine Rolle", "Mon rôle"),
  value: l10n("Value delivered", "Ergebnis", "Valeur apportée"),
};

export const nexusGlance: CaseStudyGlance = {
  problem: l10n(
    "Business software fragments when every module brings its own idea of who the user is, which company they belong to and what they may do. One leaked tenant boundary is a data breach.",
    "Business-Software zerfällt, wenn jedes Modul eigene Vorstellungen davon hat, wer der Nutzer ist, zu welchem Unternehmen er gehört und was er darf. Eine einzige undichte Mandantengrenze ist ein Datenleck.",
    "Un logiciel métier se fragmente quand chaque module a sa propre idée de l’utilisateur, de son entreprise et de ses droits. Une seule frontière de locataire perméable est une fuite de données.",
  ),
  role: l10n(
    "Independent project. I designed and built the platform layer: identity, RBAC, tenant isolation, the security middleware, automated tests and CI.",
    "Eigenständiges Projekt. Ich habe die Plattformschicht entworfen und gebaut: Identität, RBAC, Mandantentrennung, Sicherheits-Middleware, automatisierte Tests und CI.",
    "Projet indépendant. J’ai conçu et construit la couche plateforme : identité, RBAC, isolation des locataires, middleware de sécurité, tests automatisés et CI.",
  ),
  value: l10n(
    "Modules inherit one verified access model instead of reimplementing it, so a new module cannot quietly weaken isolation.",
    "Module übernehmen ein geprüftes Zugriffsmodell, statt es neu zu bauen. Ein neues Modul kann die Trennung nicht unbemerkt schwächen.",
    "Les modules héritent d’un modèle d’accès vérifié au lieu de le réimplémenter : un nouveau module ne peut pas affaiblir l’isolation en silence.",
  ),
};

export const ghostGlance: CaseStudyGlance = {
  problem: l10n(
    "A training product with a web client and a desktop app must keep accounts, tokens and progress consistent across both without exposing the database.",
    "Ein Trainingsprodukt mit Webclient und Desktop-App muss Konten, Tokens und Fortschritt auf beiden konsistent halten, ohne die Datenbank offenzulegen.",
    "Un produit de formation avec client web et application de bureau doit garder comptes, jetons et progression cohérents sans exposer la base de données.",
  ),
  role: l10n(
    "Independent project. I built the Node.js API, authentication with token rotation, both clients’ integration and the release audit.",
    "Eigenständiges Projekt. Ich habe die Node.js-API, die Authentifizierung mit Token-Rotation, die Anbindung beider Clients und das Release-Audit umgesetzt.",
    "Projet indépendant. J’ai réalisé l’API Node.js, l’authentification avec rotation des jetons, l’intégration des deux clients et l’audit de livraison.",
  ),
  value: l10n(
    "One API is the only database client, and the release audit states plainly what is ready for controlled demos and what is not ready for public distribution.",
    "Eine einzige API greift auf die Datenbank zu, und das Release-Audit benennt klar, was für kontrollierte Demos bereit ist und was nicht für die öffentliche Verteilung.",
    "Une seule API accède à la base de données, et l’audit de livraison dit clairement ce qui est prêt pour des démos encadrées et ce qui ne l’est pas pour une diffusion publique.",
  ),
};
