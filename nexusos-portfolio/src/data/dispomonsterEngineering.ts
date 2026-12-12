/**
 * DispoMonster engineering case study.
 *
 * Sources: the project's requirements traceability matrix, release records
 * (RC 4.x, production run of 12 December 2026), recovery record and test suites,
 * reviewed on 12 December 2026. Deliberately omitted: domains, hosting provider,
 * repository names, table and column names, customer and staff names, internal
 * identifiers and incident detail.
 */
import { l10n, type L10n } from "~/i18n/l10n";
import type { CaseStudyGlance } from "~/data/positioning";

type Area = {
  id: string;
  title: L10n<string>;
  challenge: L10n<string>;
  decision: L10n<string>;
  implementation: L10n<string>;
  verification: L10n<string>;
  value: L10n<string>;
};

export const engineering = {
  status: l10n("In development · Applify GmbH", "In Entwicklung · Applify GmbH", "En développement · Applify GmbH"),
  subtitle: l10n(
    "Workforce scheduling and management platform. Professional project at Applify GmbH, in active development.",
    "Plattform für Personaleinsatzplanung und -verwaltung. Berufliches Projekt bei der Applify GmbH, in aktiver Entwicklung.",
    "Plateforme de planification et de gestion du personnel. Projet professionnel chez Applify GmbH, en cours de développement.",
  ),
  summary: l10n(
    "Staffing teams need to know exactly when a freelancer can work, and that answer must stay correct as schedules, rules and the database evolve. I am responsible for the backend engineering, architecture and release process behind that answer.",
    "Einsatzteams müssen genau wissen, wann ein Freelancer arbeiten kann, und diese Antwort muss korrekt bleiben, während sich Pläne, Regeln und die Datenbank weiterentwickeln. Ich verantworte das Backend-Engineering, die Architektur und den Release-Prozess dahinter.",
    "Les équipes de planification doivent savoir exactement quand un freelance peut travailler, et cette réponse doit rester juste à mesure que les plannings, les règles et la base de données évoluent. Je suis responsable de l’ingénierie backend, de l’architecture et du processus de livraison qui la garantissent.",
  ),
  stack: ["Rust", "Axum", "sqlx", "PostgreSQL", "SvelteKit SSR", "TypeScript", "Docker (amd64 + arm64)", "GitHub Actions"],
  areasTitle: l10n("Engineering decisions", "Technische Entscheidungen", "Décisions d’ingénierie"),
  areasIntro: l10n(
    "Eight areas I own. Each states the challenge, the decision and why, how it was built, the evidence, and what it protects for the business.",
    "Acht Bereiche in meiner Verantwortung. Jeweils mit Herausforderung, Entscheidung und Begründung, Umsetzung, Nachweis und dem, was sie für das Unternehmen absichert.",
    "Huit domaines sous ma responsabilité. Pour chacun : le défi, la décision et sa raison, la mise en œuvre, la preuve et ce qu’elle protège pour l’entreprise.",
  ),
  labels: {
    challenge: l10n("Challenge", "Herausforderung", "Défi"),
    decision: l10n("Decision and rationale", "Entscheidung und Begründung", "Décision et justification"),
    implementation: l10n("Implementation", "Umsetzung", "Mise en œuvre"),
    verification: l10n("Evidence", "Nachweis", "Preuve"),
    value: l10n("Business value", "Nutzen für das Unternehmen", "Valeur pour l’entreprise"),
  },
  areas: [
    {
      id: "architecture",
      title: l10n("System architecture & API", "Systemarchitektur & API", "Architecture et API"),
      challenge: l10n(
        "A browser frontend, a Rust API and PostgreSQL must agree on every type and every session without cross-origin workarounds.",
        "Browser-Frontend, Rust-API und PostgreSQL müssen bei jedem Typ und jeder Sitzung übereinstimmen, ohne Cross-Origin-Umwege.",
        "Un frontend navigateur, une API Rust et PostgreSQL doivent s’accorder sur chaque type et chaque session, sans contournement cross-origin.",
      ),
      decision: l10n(
        "Serve the server-rendered frontend and the API from one origin behind a reverse proxy, and generate frontend types from the Rust types instead of maintaining them twice.",
        "Server-gerendertes Frontend und API über einen Origin hinter einem Reverse Proxy ausliefern und Frontend-Typen aus den Rust-Typen generieren, statt sie doppelt zu pflegen.",
        "Servir le frontend rendu côté serveur et l’API depuis une même origine derrière un reverse proxy, et générer les types du frontend depuis les types Rust plutôt que de les maintenir deux fois.",
      ),
      implementation: l10n(
        "Axum and sqlx on PostgreSQL, a durable job queue in the database, an append-only audit log, and a request context derived on the server, never from client input.",
        "Axum und sqlx auf PostgreSQL, eine dauerhafte Job-Queue in der Datenbank, ein nur anfügbares Audit-Log und ein Anfragekontext, der auf dem Server entsteht, nie aus Client-Eingaben.",
        "Axum et sqlx sur PostgreSQL, une file de tâches durable en base, un journal d’audit en ajout seul et un contexte de requête établi côté serveur, jamais à partir des entrées client.",
      ),
      verification: l10n(
        "CI fails when the generated TypeScript types are out of date. Integration tests drive the real router against real PostgreSQL.",
        "Die CI schlägt fehl, wenn die generierten TypeScript-Typen veraltet sind. Integrationstests steuern den echten Router gegen echtes PostgreSQL.",
        "La CI échoue si les types TypeScript générés ne sont plus à jour. Les tests d’intégration pilotent le vrai routeur sur un vrai PostgreSQL.",
      ),
      value: l10n(
        "A whole class of frontend–backend mismatches is caught before review, which keeps feature work fast as the codebase grows.",
        "Eine ganze Klasse von Frontend-Backend-Abweichungen fällt vor dem Review auf; die Feature-Entwicklung bleibt schnell, während der Code wächst.",
        "Toute une catégorie d’incohérences frontend–backend est détectée avant la revue, ce qui garde le développement rapide à mesure que le code grandit.",
      ),
    },
    {
      id: "availability",
      title: l10n("Scheduling & availability engine", "Planungs- & Verfügbarkeitslogik", "Moteur de planification et de disponibilité"),
      challenge: l10n(
        "Planners need minute-accurate availability that combines working hours, absences, exceptions and bookings, and every screen must show the same answer.",
        "Disponenten brauchen minutengenaue Verfügbarkeit aus Arbeitszeiten, Abwesenheiten, Ausnahmen und Buchungen, und jede Ansicht muss dieselbe Antwort zeigen.",
        "Les planificateurs ont besoin d’une disponibilité à la minute qui combine horaires, absences, exceptions et réservations, avec la même réponse sur chaque écran.",
      ),
      decision: l10n(
        "Compute availability on the server in one fixed order: working hours, minus absences, plus time given back, minus confirmed bookings last, so restoring time can never free a booked slot.",
        "Verfügbarkeit auf dem Server in fester Reihenfolge berechnen: Arbeitszeit, minus Abwesenheiten, plus zurückgegebene Zeit, minus bestätigte Buchungen zuletzt. So kann zurückgegebene Zeit nie einen gebuchten Termin freigeben.",
        "Calculer la disponibilité sur le serveur dans un ordre fixe : horaires, moins absences, plus temps rendu, moins réservations confirmées en dernier ; rendre du temps ne peut donc jamais libérer un créneau réservé.",
      ),
      implementation: l10n(
        "Times are stored as wall-clock values in the freelancer’s IANA time zone. Non-existent spring-forward times are rejected, and ambiguous autumn times resolve to the earlier instant so no blocked hour disappears.",
        "Zeiten werden als lokale Uhrzeit in der IANA-Zeitzone des Freelancers gespeichert. Nicht existierende Zeiten bei der Sommerzeitumstellung werden abgelehnt, doppelte Herbstzeiten auf den früheren Zeitpunkt aufgelöst, damit keine gesperrte Stunde verschwindet.",
        "Les heures sont stockées en heure locale dans le fuseau IANA du freelance. Les heures inexistantes au passage à l’heure d’été sont refusées et les heures ambiguës d’automne prennent l’instant le plus tôt : aucune heure bloquée ne disparaît.",
      ),
      verification: l10n(
        "Tests cover mixed days, several intervals on one date, overnight ranges, both daylight-saving transitions and the rule that a restoration never frees a confirmed booking.",
        "Tests decken gemischte Tage, mehrere Zeiträume an einem Datum, Nachtzeiträume, beide Zeitumstellungen und die Regel ab, dass zurückgegebene Zeit nie eine bestätigte Buchung freigibt.",
        "Les tests couvrent les journées mixtes, plusieurs créneaux sur une date, les plages de nuit, les deux changements d’heure et la règle selon laquelle une réouverture ne libère jamais une réservation confirmée.",
      ),
      value: l10n(
        "Planners can trust the calendar: no phantom gaps and no hours lost at daylight-saving changes. The booking rule is fixed in advance: confirmed bookings always win, although the booking lifecycle itself is not built yet.",
        "Disponenten können dem Kalender vertrauen: keine Scheinlücken und keine verlorenen Stunden bei der Zeitumstellung. Die Buchungsregel steht bereits fest: Bestätigte Buchungen haben immer Vorrang, auch wenn der Buchungsablauf selbst noch nicht gebaut ist.",
        "Les planificateurs peuvent se fier au calendrier : pas de faux créneaux, pas d’heures perdues aux changements d’heure. La règle de réservation est fixée d’avance : une réservation confirmée l’emporte toujours, même si le cycle de réservation n’est pas encore construit.",
      ),
    },
    {
      id: "recurrence",
      title: l10n("Recurring absences", "Wiederkehrende Abwesenheiten", "Absences récurrentes"),
      challenge: l10n(
        "Weekly or monthly absence patterns must support single-date exceptions without rewriting the whole series or storing thousands of rows.",
        "Wöchentliche oder monatliche Abwesenheitsmuster brauchen Ausnahmen für einzelne Termine, ohne die ganze Serie neu zu schreiben oder Tausende Zeilen zu speichern.",
        "Les absences hebdomadaires ou mensuelles doivent accepter des exceptions ponctuelles sans réécrire toute la série ni stocker des milliers de lignes.",
      ),
      decision: l10n(
        "Store the rule, not the occurrences. Occurrences are expanded on read inside a bounded window, and stale edits are rejected through optimistic locking.",
        "Die Regel speichern, nicht die Vorkommen. Vorkommen werden beim Lesen in einem begrenzten Fenster berechnet; veraltete Änderungen werden per optimistischem Locking abgelehnt.",
        "Stocker la règle, pas les occurrences. Elles sont calculées à la lecture sur une fenêtre bornée, et les modifications obsolètes sont refusées par verrouillage optimiste.",
      ),
      implementation: l10n(
        "Daily, weekly and monthly rules, weekday sets, end conditions, per-weekday times and overnight ranges. Legacy availability data is frozen by database triggers rather than converted, so nothing is silently rewritten.",
        "Tägliche, wöchentliche und monatliche Regeln, Wochentagsauswahl, Endbedingungen, Zeiten je Wochentag und Nachtzeiträume. Alte Verfügbarkeitsdaten werden per Datenbank-Trigger eingefroren statt konvertiert; nichts wird stillschweigend umgeschrieben.",
        "Règles quotidiennes, hebdomadaires et mensuelles, choix des jours, conditions de fin, horaires par jour et plages de nuit. Les anciennes disponibilités sont figées par des triggers plutôt que converties : rien n’est réécrit en silence.",
      ),
      verification: l10n(
        "12 of 13 acceptance criteria passed on 30 November. The open criterion at that date was the product decision to enable the feature for users.",
        "12 von 13 Abnahmekriterien bestanden am 30. November. Offen war zu diesem Zeitpunkt die Produktentscheidung über die Freischaltung für Nutzer.",
        "12 critères d’acceptation sur 13 validés le 30 novembre. Restait alors la décision produit d’activer la fonctionnalité pour les utilisateurs.",
      ),
      value: l10n(
        "Freelancers describe recurring absences once and adjust single dates without touching the series, while existing data stays untouched.",
        "Freelancer erfassen wiederkehrende Abwesenheiten einmal und ändern einzelne Termine, ohne die Serie anzufassen; bestehende Daten bleiben unangetastet.",
        "Les freelances saisissent une fois leurs absences récurrentes et ajustent une date sans toucher à la série ; les données existantes restent intactes.",
      ),
    },
    {
      id: "migrations",
      title: l10n("Database migrations", "Datenbankmigrationen", "Migrations de base de données"),
      challenge: l10n(
        "A schema change must reach production without downtime, without losing data, and with a way back if the new version misbehaves.",
        "Eine Schemaänderung muss ohne Ausfall und ohne Datenverlust in Produktion gehen, mit einem Rückweg, falls die neue Version Probleme macht.",
        "Une modification de schéma doit arriver en production sans interruption, sans perte de données et avec une voie de retour si la nouvelle version pose problème.",
      ),
      decision: l10n(
        "After a release candidate turned out to have no safe rollback path, the project moved to expand–contract, which I now apply to every schema change: a release only adds structure, and tightening ships in a later release.",
        "Nachdem sich ein Release-Kandidat ohne sicheren Rückweg gezeigt hatte, wurde das Projekt auf Expand-Contract umgestellt, das ich seitdem bei jeder Schemaänderung anwende: Ein Release fügt nur Struktur hinzu, Verschärfungen folgen in einem späteren Release.",
        "Après qu’une version candidate s’est révélée sans retour arrière sûr, le projet est passé à l’approche expand–contract, que j’applique depuis à chaque changement de schéma : une version ne fait qu’ajouter de la structure, le resserrement vient dans une version ultérieure.",
      ),
      implementation: l10n(
        "Migrations run as a separate job before the API, with status, verify and apply commands and lock and statement timeouts. New constraints are added NOT VALID and validated later. Rollback scripts that would lose data raise an error instead.",
        "Migrationen laufen als eigener Job vor der API, mit Status-, Prüf- und Anwendungsbefehlen sowie Lock- und Statement-Timeouts. Neue Constraints kommen als NOT VALID und werden später validiert. Rollback-Skripte, die Daten verlieren würden, brechen mit Fehler ab.",
        "Les migrations s’exécutent dans une tâche dédiée avant l’API, avec commandes d’état, de vérification et d’application et des délais de verrou et d’instruction. Les nouvelles contraintes sont ajoutées NOT VALID et validées ensuite. Les scripts de retour arrière qui perdraient des données échouent.",
      ),
      verification: l10n(
        "40 migrations in the production ledger. 24 have reversible pairs, 15 rollbacks refuse data loss, and in rehearsal an N−1 bridge image served the newer schema.",
        "40 Migrationen im Produktions-Ledger. 24 haben umkehrbare Paare, 15 Rollbacks verweigern Datenverlust, und im Probelauf bediente ein N−1-Bridge-Image das neuere Schema.",
        "40 migrations dans le registre de production. 24 ont une paire réversible, 15 retours arrière refusent la perte de données, et, en répétition, une image passerelle N−1 a servi le nouveau schéma.",
      ),
      value: l10n(
        "Releases no longer force a choice between downtime and data risk. In rehearsal, a bad deploy could be rolled back to the bridge image without restoring a backup.",
        "Releases erzwingen keine Wahl mehr zwischen Ausfall und Datenrisiko. In der Generalprobe ließ sich ein fehlerhaftes Deployment ohne Backup-Wiederherstellung auf das Bridge-Image zurückrollen.",
        "Les livraisons n’imposent plus de choisir entre interruption et risque sur les données. En répétition, un mauvais déploiement a pu être annulé vers l’image passerelle sans restaurer de sauvegarde.",
      ),
    },
    {
      id: "security",
      title: l10n("Security & data integrity", "Sicherheit & Datenintegrität", "Sécurité et intégrité des données"),
      challenge: l10n(
        "The platform holds personal data of freelancers and staff. A single role mix-up would expose it.",
        "Die Plattform speichert personenbezogene Daten von Freelancern und Mitarbeitenden. Eine einzige Rollenverwechslung würde sie offenlegen.",
        "La plateforme contient des données personnelles de freelances et du personnel interne. Une seule confusion de rôle les exposerait.",
      ),
      decision: l10n(
        "Make the unsafe path hard to write: the request context can only be created by server code, enforced at compile time, and staff and freelancers have separate identities, sessions and cookies.",
        "Den unsicheren Weg erschweren: Der Anfragekontext kann nur im Servercode entstehen, zur Compile-Zeit erzwungen, und Mitarbeitende und Freelancer haben getrennte Identitäten, Sitzungen und Cookies.",
        "Rendre le chemin dangereux difficile à écrire : le contexte de requête ne peut être créé que par le code serveur, garanti à la compilation, et personnel interne et freelances ont des identités, sessions et cookies distincts.",
      ),
      implementation: l10n(
        "Argon2id passwords, opaque session tokens in HttpOnly, SameSite, Secure cookies stored server-side only as SHA-256 digests, origin-based CSRF refusal, HMAC-keyed rate limits, AES-256-GCM encryption for queued mail, fail-closed malware scanning and lossless removal of photo location data. GDPR export and erasure are built in.",
        "Argon2id-Passwörter, opake Sitzungstokens in HttpOnly-, SameSite- und Secure-Cookies, serverseitig nur als SHA-256-Digest gespeichert, CSRF-Abwehr über den Origin, HMAC-basierte Rate-Limits, AES-256-GCM-Verschlüsselung für ausgehende Mails, Malware-Scan mit Fail-Closed und verlustfreies Entfernen von Standortdaten aus Fotos. DSGVO-Export und -Löschung sind integriert.",
        "Mots de passe en Argon2id, jetons de session opaques dans des cookies HttpOnly, SameSite et Secure, conservés côté serveur uniquement en empreinte SHA-256, refus CSRF par l’origine, limitation de débit à clé HMAC, chiffrement AES-256-GCM des e-mails en file, analyse antivirus fail-closed et suppression sans perte des données de localisation des photos. Export et effacement RGPD intégrés.",
      ),
      verification: l10n(
        "Compile-fail doctests prove that a tenant context cannot be forged outside the server code; acceptance checks confirm that each session type is refused on the other’s routes. Suspending an account revokes its sessions.",
        "Compile-Fail-Doctests belegen, dass sich ein Mandantenkontext außerhalb des Servercodes nicht fälschen lässt; Abnahmetests bestätigen, dass jeder Sitzungstyp auf den Routen des anderen abgewiesen wird. Die Sperrung eines Kontos widerruft seine Sitzungen.",
        "Des doctests de non-compilation prouvent qu’un contexte de tenant ne peut pas être forgé hors du code serveur ; les tests de recette confirment que chaque type de session est refusé sur les routes de l’autre. La suspension d’un compte révoque ses sessions.",
      ),
      value: l10n(
        "Personal data is protected by construction rather than by reviewer attention, which lowers breach risk and simplifies GDPR obligations.",
        "Personenbezogene Daten sind konstruktiv geschützt, nicht durch die Aufmerksamkeit im Review. Das senkt das Risiko von Datenlecks und vereinfacht DSGVO-Pflichten.",
        "Les données personnelles sont protégées par construction, et non par la vigilance des relecteurs : moins de risque de fuite et des obligations RGPD simplifiées.",
      ),
    },
    {
      id: "testing",
      title: l10n("Automated testing", "Automatisierte Tests", "Tests automatisés"),
      challenge: l10n(
        "Scheduling rules interact in ways that manual testing cannot cover, and every regression reaches planners directly.",
        "Planungsregeln greifen so ineinander, dass manuelle Tests sie nicht abdecken, und jede Regression trifft die Disponenten direkt.",
        "Les règles de planification interagissent d’une manière qu’aucun test manuel ne couvre, et chaque régression touche directement les planificateurs.",
      ),
      decision: l10n(
        "Test against real infrastructure: real PostgreSQL, the real router, and local mock servers for external services instead of stubbing the project’s own code.",
        "Gegen echte Infrastruktur testen: echtes PostgreSQL, der echte Router und lokale Mock-Server für externe Dienste, statt den eigenen Code zu stubben.",
        "Tester contre une infrastructure réelle : vrai PostgreSQL, vrai routeur et serveurs simulés locaux pour les services externes, plutôt que de simuler le code du projet.",
      ),
      implementation: l10n(
        "More than 800 Rust test functions across unit and integration suites, plus browser component tests for the frontend, all run on every pull request.",
        "Über 800 Rust-Testfunktionen in Unit- und Integrations-Suites sowie Browser-Komponententests für das Frontend, alle bei jedem Pull Request.",
        "Plus de 800 fonctions de test Rust en suites unitaires et d’intégration, plus des tests de composants navigateur pour le frontend, exécutés à chaque pull request.",
      ),
      verification: l10n(
        "The release build of 11 December passed 767 of 767 frontend tests. The bridge release suite passed 683 of 683 after a rehearsal exposed a data-loss defect in the rollback image, which was fixed and re-verified before release.",
        "Der Release-Build vom 11. Dezember bestand 767 von 767 Frontend-Tests. Die Bridge-Suite bestand 683 von 683, nachdem ein Probelauf einen Datenverlust-Fehler im Rollback-Image aufgedeckt hatte, der vor dem Release behoben und erneut geprüft wurde.",
        "Le build du 11 décembre a validé 767 tests frontend sur 767. La suite de l’image passerelle en a validé 683 sur 683, après qu’une répétition a révélé dans l’image de retour arrière un défaut de perte de données, corrigé et revérifié avant la mise en production.",
      ),
      value: l10n(
        "Defects surface in CI and rehearsals instead of in production; the rollback defect would otherwise have lost data during a real rollback.",
        "Fehler zeigen sich in CI und Probeläufen statt in Produktion; der Rollback-Fehler hätte sonst bei einem echten Rollback Daten gelöscht.",
        "Les défauts apparaissent en CI et en répétition plutôt qu’en production ; le défaut de retour arrière aurait sinon fait perdre des données lors d’un vrai retour arrière.",
      ),
    },
    {
      id: "release",
      title: l10n("Release engineering", "Release-Engineering", "Ingénierie des mises en production"),
      challenge: l10n(
        "Each production release has to be repeatable, provable and reversible, and a rollback must be safe to execute under pressure.",
        "Jedes Produktiv-Release muss wiederholbar, belegbar und umkehrbar sein, und ein Rollback muss auch unter Druck sicher durchführbar sein.",
        "Chaque mise en production doit être reproductible, prouvée et réversible, et un retour arrière doit pouvoir s’exécuter sans risque, même sous pression.",
      ),
      decision: l10n(
        "Gate every release on executed evidence: nothing is called done until a rehearsal, the production checks and the acceptance run have passed.",
        "Jedes Release an tatsächlich ausgeführte Prüfungen binden: Nichts gilt als fertig, bevor Generalprobe, Produktionsprüfungen und Abnahme bestanden sind.",
        "Conditionner chaque mise en production à des contrôles réellement exécutés : rien n’est terminé tant que la répétition, les contrôles de production et la recette n’ont pas réussi.",
      ),
      implementation: l10n(
        "Pull-request gates (formatting, clippy, Rust suites on PostgreSQL, type sync, browser tests), multi-architecture images tagged per commit, a documented pre-release backup with test restore, two-person approval for rollback, then smoke and signed-in acceptance checks.",
        "Prüfungen bei jedem Pull Request (Formatierung, Clippy, Rust-Suites auf PostgreSQL, Typ-Synchronisierung, Browser-Tests), Multi-Architektur-Images je Commit, ein dokumentiertes Backup mit Test-Wiederherstellung vor dem Release, Vier-Augen-Freigabe für Rollbacks, danach Smoke- und Abnahmetests mit Anmeldung.",
        "Contrôles à chaque pull request (formatage, clippy, suites Rust sur PostgreSQL, synchronisation des types, tests navigateur), images multi-architectures étiquetées par commit, sauvegarde documentée avec restauration de test avant la mise en production, double validation pour tout retour arrière, puis smoke tests et recette authentifiée.",
      ),
      verification: l10n(
        "A rehearsal restored from backup passed 43 of 43 gates; a four-hour soak ran 954 of 954 cycles with zero API errors. On 12 December 2026 production smoke, catalogue setup and signed-in acceptance all passed.",
        "Eine Generalprobe auf einem aus dem Backup wiederhergestellten System bestand 43 von 43 Prüfungen; ein vierstündiger Dauertest lief 954 von 954 Zyklen ohne API-Fehler. Am 12. Dezember 2026 bestanden Smoke-Test, Katalogeinrichtung und Abnahme mit Anmeldung in Produktion.",
        "Une répétition restaurée depuis une sauvegarde a validé 43 contrôles sur 43 ; un test d’endurance de quatre heures a enchaîné 954 cycles sur 954 sans erreur d’API. Le 12 décembre 2026, smoke tests, mise en place du catalogue et recette authentifiée ont réussi en production.",
      ),
      value: l10n(
        "Go-live decisions are made on facts. The business knows what was verified, what is pending and how to undo a release.",
        "Go-live-Entscheidungen beruhen auf Fakten. Das Unternehmen weiß, was geprüft ist, was aussteht und wie ein Release rückgängig gemacht wird.",
        "Les décisions de mise en ligne reposent sur des faits : l’entreprise sait ce qui est vérifié, ce qui reste à faire et comment annuler une livraison.",
      ),
    },
    {
      id: "reliability",
      title: l10n("Reliability & disaster recovery", "Zuverlässigkeit & Disaster Recovery", "Fiabilité et reprise après sinistre"),
      challenge: l10n(
        "A scheduling platform is only useful if it is available and its data survives failure.",
        "Eine Planungsplattform nützt nur, wenn sie verfügbar ist und ihre Daten einen Ausfall überstehen.",
        "Une plateforme de planification n’est utile que si elle est disponible et si ses données survivent à une panne.",
      ),
      decision: l10n(
        "Treat recovery as unproven until a restore has been executed, and report the gaps explicitly instead of implying coverage.",
        "Wiederherstellung gilt als unbewiesen, bis sie ausgeführt wurde, und Lücken werden ausdrücklich benannt, statt Absicherung vorzutäuschen.",
        "Considérer la reprise comme non prouvée tant qu’une restauration n’a pas été exécutée, et signaler les lacunes au lieu de laisser croire à une couverture.",
      ),
      implementation: l10n(
        "The release procedure requires a checksummed backup and a test restore into a separate database before each release. One full rehearsal ran on a stack restored from a durable backup, and the migration job checks state before it changes anything.",
        "Das Release-Verfahren verlangt vor jedem Release ein Backup mit Prüfsumme und eine Test-Wiederherstellung in eine separate Datenbank. Eine vollständige Generalprobe lief auf einem aus einem dauerhaften Backup wiederhergestellten System, und der Migrationsjob prüft den Zustand, bevor er etwas ändert.",
        "La procédure exige avant chaque mise en production une sauvegarde avec somme de contrôle et une restauration de test dans une base distincte. Une répétition complète a tourné sur un environnement restauré depuis une sauvegarde durable, et la tâche de migration vérifie l’état avant toute modification.",
      ),
      verification: l10n(
        "Open and stated as such: automated off-site backups, a scheduled restore drill and monitoring with alerting are not in place yet, and no production restore drill has been recorded. Disaster recovery is therefore not claimed.",
        "Offen und so benannt: automatische externe Backups, regelmäßige Wiederherstellungsübungen und Monitoring mit Alarmierung fehlen noch, und eine Wiederherstellungsübung in Produktion ist nicht dokumentiert. Disaster Recovery wird daher nicht beansprucht.",
        "Ouvert et annoncé comme tel : sauvegardes externes automatisées, exercice de restauration planifié et supervision avec alertes ne sont pas encore en place, et aucun exercice de restauration en production n’est consigné. La reprise après sinistre n’est donc pas revendiquée.",
      ),
      value: l10n(
        "Management sees the real continuity risk and the next steps to close it, rather than a false sense of safety.",
        "Die Geschäftsführung sieht das tatsächliche Ausfallrisiko und die nächsten Schritte, statt sich in falscher Sicherheit zu wiegen.",
        "La direction voit le risque réel de continuité et les prochaines étapes pour le réduire, plutôt qu’un faux sentiment de sécurité.",
      ),
    },
  ] satisfies Area[],
  architectureIntro: l10n(
    "How availability is computed and how a change travels safely from pull request to production.",
    "Wie Verfügbarkeit berechnet wird und wie eine Änderung sicher vom Pull Request in Produktion gelangt.",
    "Comment la disponibilité est calculée et comment une modification passe sans risque de la pull request à la production.",
  ),
  scheduleDiagram: l10n("Availability computation", "Berechnung der Verfügbarkeit", "Calcul de la disponibilité"),
  scheduling: [
    l10n("Working hours", "Arbeitszeit", "Horaires de travail"),
    l10n("− Absences, including recurring series", "− Abwesenheiten, inklusive Serien", "− Absences, séries comprises"),
    l10n("+ Time given back on a single date", "+ Zurückgegebene Zeit an einem Datum", "+ Temps rendu sur une date"),
    l10n("− Confirmed bookings, always last", "− Bestätigte Buchungen, immer zuletzt", "− Réservations confirmées, toujours en dernier"),
  ],
  migrationDiagram: l10n("Expand–contract migration", "Expand-Contract-Migration", "Migration expand–contract"),
  migration: [
    l10n("Expand: add structure, constraints NOT VALID", "Expand: Struktur ergänzen, Constraints NOT VALID", "Expand : ajouter la structure, contraintes NOT VALID"),
    l10n("Validate without blocking writes", "Ohne Schreibsperre validieren", "Valider sans bloquer les écritures"),
    l10n("N−1 bridge can serve the new schema", "N−1-Bridge bedient das neue Schema", "La passerelle N−1 sert le nouveau schéma"),
    l10n("Contract in a later release", "Contract in einem späteren Release", "Contract dans une version ultérieure"),
  ],
  releaseDiagram: l10n("Release pipeline", "Release-Pipeline", "Chaîne de livraison"),
  release: [
    l10n("Pull-request gates", "Pull-Request-Prüfungen", "Contrôles de pull request"),
    l10n("Backup and test restore", "Backup und Test-Wiederherstellung", "Sauvegarde et restauration de test"),
    l10n("Migration job, then API rollout", "Migrationsjob, dann API-Rollout", "Tâche de migration, puis déploiement de l’API"),
    l10n("Smoke and signed-in acceptance", "Smoke-Test und Abnahme mit Anmeldung", "Smoke tests et recette authentifiée"),
  ],
  pending: l10n("Pending", "Ausstehend", "En attente"),
  galleryTitle: l10n("Architecture and security diagrams", "Architektur- und Sicherheitsdiagramme", "Schémas d’architecture et de sécurité"),
  galleryNote: l10n(
    "Diagrams drawn from the implementation and release records. Labels are generic by design; the proposed security architecture is marked as proposed on every element.",
    "Diagramme auf Basis von Implementierung und Release-Protokollen. Bezeichnungen sind bewusst generisch; die vorgeschlagene Sicherheitsarchitektur ist auf jedem Element als Vorschlag markiert.",
    "Schémas établis à partir de l’implémentation et des registres de livraison. Les libellés sont volontairement génériques ; l’architecture de sécurité proposée est signalée comme telle sur chaque élément.",
  ),
  securityImplementedTitle: l10n("Security controls in place", "Umgesetzte Sicherheitsmaßnahmen", "Contrôles de sécurité en place"),
  securityImplemented: [
    l10n("Argon2id password hashing", "Argon2id-Passwort-Hashing", "Hachage des mots de passe en Argon2id"),
    l10n("Opaque session tokens in HttpOnly, SameSite, Secure cookies; stored server-side only as SHA-256 digests", "Opake Sitzungstokens in HttpOnly-, SameSite- und Secure-Cookies; serverseitig nur als SHA-256-Digest gespeichert", "Jetons de session opaques dans des cookies HttpOnly, SameSite et Secure ; conservés côté serveur en empreinte SHA-256 uniquement"),
    l10n("Separate staff and freelancer identities, sessions and cookies; server-only request context enforced at compile time", "Getrennte Identitäten, Sitzungen und Cookies für Mitarbeitende und Freelancer; Anfragekontext nur serverseitig, zur Compile-Zeit erzwungen", "Identités, sessions et cookies distincts pour le personnel et les freelances ; contexte de requête réservé au serveur, garanti à la compilation"),
    l10n("Origin-based CSRF refusal and HMAC-keyed rate limits", "CSRF-Abwehr über den Origin und HMAC-basierte Rate-Limits", "Refus CSRF par l’origine et limitation de débit à clé HMAC"),
    l10n("AES-256-GCM encryption for queued mail; fail-closed malware scanning", "AES-256-GCM für ausgehende Mails; Malware-Scan mit Fail-Closed", "Chiffrement AES-256-GCM des e-mails en file ; analyse antivirus fail-closed"),
    l10n("Session revocation on account suspension; GDPR export and erasure", "Sitzungswiderruf bei Kontosperrung; DSGVO-Export und -Löschung", "Révocation des sessions à la suspension ; export et effacement RGPD"),
  ],
  securityProposedTitle: l10n("Proposed, not yet implemented", "Vorgeschlagen, noch nicht umgesetzt", "Proposé, pas encore mis en œuvre"),
  securityProposed: [
    l10n("Automated, encrypted off-site backups", "Automatische, verschlüsselte externe Backups", "Sauvegardes externes automatisées et chiffrées"),
    l10n("Scheduled restore drills with recorded recovery times", "Regelmäßige Wiederherstellungsübungen mit dokumentierten Wiederherstellungszeiten", "Exercices de restauration planifiés avec temps de reprise consignés"),
    l10n("Monitoring and alerting on availability and errors", "Monitoring und Alarmierung für Verfügbarkeit und Fehler", "Supervision et alertes sur la disponibilité et les erreurs"),
  ],
};

export const dispoGlance: CaseStudyGlance = {
  problem: l10n(
    "Staffing teams lose time and trust when availability is wrong. The platform must compute it exactly and keep doing so while the product changes weekly.",
    "Einsatzteams verlieren Zeit und Vertrauen, wenn Verfügbarkeiten falsch sind. Die Plattform muss sie exakt berechnen, auch während sich das Produkt wöchentlich ändert.",
    "Les équipes de planification perdent du temps et de la confiance quand la disponibilité est fausse. La plateforme doit la calculer exactement, même quand le produit évolue chaque semaine.",
  ),
  role: l10n(
    "Backend & Systems Engineer at Applify GmbH. I lead and carry out the backend, database, security, testing and release engineering, directing AI coding agents and verifying their output with checks that actually ran. The initial scaffold and first CI/CD setup came from a colleague; product decisions belong to the stakeholders.",
    "Backend- & Systems-Engineer bei der Applify GmbH. Ich leite und verantworte Backend, Datenbank, Sicherheit, Tests und Release-Engineering, steuere dabei KI-Coding-Agenten und prüfe deren Ergebnisse mit tatsächlich ausgeführten Prüfungen. Grundgerüst und erste CI/CD stammen von einem Kollegen; Produktentscheidungen liegen bei den Stakeholdern.",
    "Ingénieur backend et systèmes chez Applify GmbH. Je dirige et réalise l’ingénierie backend, base de données, sécurité, tests et livraison, en pilotant des agents de code IA et en vérifiant leur production par des contrôles réellement exécutés. La structure initiale et la première CI/CD viennent d’un collègue ; les décisions produit appartiennent aux parties prenantes.",
  ),
  value: l10n(
    "A production system that ships through rehearsals, a documented backup-and-restore step and rehearsed rollback paths, where every readiness claim is backed by a check that actually ran.",
    "Ein Produktivsystem, das über Generalproben, einen dokumentierten Backup-und-Restore-Schritt und erprobte Rückwege ausgeliefert wird und bei dem jede Aussage zur Reife durch eine tatsächlich ausgeführte Prüfung belegt ist.",
    "Un système en production livré au fil de répétitions, d’une étape documentée de sauvegarde et restauration et de voies de retour éprouvées, où chaque affirmation de maturité repose sur un contrôle réellement exécuté.",
  ),
};

export type DiagramStatus = "implemented" | "verified" | "proposed";

/**
 * Badge wording for the architecture diagrams. "Verified" is used only where
 * the areas above record an executed check for what the diagram shows.
 */
export const diagramStatusLabels: Record<DiagramStatus, L10n<string>> = {
  implemented: l10n("Implemented", "Umgesetzt", "En place"),
  verified: l10n("Verified", "Verifiziert", "Vérifié"),
  proposed: l10n("Proposed — not implemented", "Vorgeschlagen — nicht umgesetzt", "Proposé — non mis en œuvre"),
};

export type ArchitectureSlide = {
  /** File name under /images/dispomonster/architecture/ (PNG, 2560 × 1440). */
  id: string;
  status: DiagramStatus;
  label: L10n<string>;
  title: L10n<string>;
  description: L10n<string>;
};

/** One slide per diagram, written only from the facts recorded above. */
export const architectureSlides: ArchitectureSlide[] = [
  {
    id: "system-architecture",
    status: "implemented",
    label: l10n("System", "System", "Système"),
    title: l10n("System architecture", "Systemarchitektur", "Architecture du système"),
    description: l10n(
      "The server-rendered SvelteKit frontend and the Rust API (Axum, sqlx) are served from one origin behind a reverse proxy, on PostgreSQL with a durable job queue in the database and an append-only audit log. The request context is derived on the server, never from client input, and frontend types are generated from the Rust types; CI fails when they are out of date.",
      "Das server-gerenderte SvelteKit-Frontend und die Rust-API (Axum, sqlx) laufen über einen Origin hinter einem Reverse Proxy, auf PostgreSQL mit dauerhafter Job-Queue in der Datenbank und einem nur anfügbaren Audit-Log. Der Anfragekontext entsteht auf dem Server, nie aus Client-Eingaben, und die Frontend-Typen werden aus den Rust-Typen generiert; die CI schlägt fehl, wenn sie veraltet sind.",
      "Le frontend SvelteKit rendu côté serveur et l’API Rust (Axum, sqlx) sont servis depuis une seule origine derrière un reverse proxy, sur PostgreSQL avec une file de tâches durable en base et un journal d’audit en ajout seul. Le contexte de requête est établi côté serveur, jamais à partir des entrées client, et les types du frontend sont générés à partir des types Rust ; la CI échoue s’ils sont obsolètes.",
    ),
  },
  {
    id: "security-architecture-implemented",
    status: "verified",
    label: l10n("Security · in place", "Sicherheit · umgesetzt", "Sécurité · en place"),
    title: l10n("Security architecture: implemented", "Sicherheitsarchitektur: umgesetzt", "Architecture de sécurité : en place"),
    description: l10n(
      "Staff and freelancers have separate identities, sessions and cookies, and the request context can only be created by server code, enforced at compile time. Argon2id passwords, opaque session tokens stored server-side only as SHA-256 digests, origin-based CSRF refusal, HMAC-keyed rate limits, AES-256-GCM for queued mail and fail-closed malware scanning. Evidence: compile-fail doctests, and acceptance checks that refuse each session type on the other’s routes.",
      "Mitarbeitende und Freelancer haben getrennte Identitäten, Sitzungen und Cookies, und der Anfragekontext kann nur im Servercode entstehen, zur Compile-Zeit erzwungen. Argon2id-Passwörter, opake Sitzungstokens, serverseitig nur als SHA-256-Digest gespeichert, CSRF-Abwehr über den Origin, HMAC-basierte Rate-Limits, AES-256-GCM für ausgehende Mails und Malware-Scan mit Fail-Closed. Nachweis: Compile-Fail-Doctests und Abnahmetests, die jeden Sitzungstyp auf den Routen des anderen abweisen.",
      "Personnel interne et freelances ont des identités, sessions et cookies distincts, et le contexte de requête ne peut être créé que par le code serveur, garanti à la compilation. Mots de passe en Argon2id, jetons de session opaques conservés côté serveur en empreinte SHA-256 uniquement, refus CSRF par l’origine, limitation de débit à clé HMAC, AES-256-GCM pour les e-mails en file et analyse antivirus fail-closed. Preuve : doctests de non-compilation et tests de recette qui refusent chaque type de session sur les routes de l’autre.",
    ),
  },
  {
    id: "security-architecture-proposed",
    status: "proposed",
    label: l10n("Security · proposed", "Sicherheit · Vorschlag", "Sécurité · proposition"),
    title: l10n("Security architecture: proposed, not implemented", "Sicherheitsarchitektur: vorgeschlagen, nicht umgesetzt", "Architecture de sécurité : proposée, non mise en œuvre"),
    description: l10n(
      "A target state, not the current system. It proposes automated, encrypted off-site backups, scheduled restore drills with recorded recovery times, and monitoring and alerting on availability and errors. None of these is in place yet and no production restore drill has been recorded, so disaster recovery is not claimed.",
      "Ein Zielzustand, nicht das aktuelle System. Vorgeschlagen werden automatische, verschlüsselte externe Backups, regelmäßige Wiederherstellungsübungen mit dokumentierten Wiederherstellungszeiten sowie Monitoring und Alarmierung für Verfügbarkeit und Fehler. Nichts davon ist bisher umgesetzt, und eine Wiederherstellungsübung in Produktion ist nicht dokumentiert; Disaster Recovery wird daher nicht beansprucht.",
      "Un état cible, pas le système actuel. Il propose des sauvegardes externes automatisées et chiffrées, des exercices de restauration planifiés avec temps de reprise consignés, ainsi qu’une supervision avec alertes sur la disponibilité et les erreurs. Rien de cela n’est encore en place et aucun exercice de restauration en production n’est consigné : la reprise après sinistre n’est donc pas revendiquée.",
    ),
  },
  {
    id: "availability-pipeline",
    status: "implemented",
    label: l10n("Availability", "Verfügbarkeit", "Disponibilité"),
    title: l10n("Availability computation", "Berechnung der Verfügbarkeit", "Calcul de la disponibilité"),
    description: l10n(
      "Availability is computed on the server in one fixed order: working hours, minus absences including recurring series, plus time given back on a single date, minus confirmed bookings last, so restoring time can never free a booked slot. Times are stored as wall-clock values in the freelancer’s IANA time zone; non-existent spring-forward times are rejected and ambiguous autumn times resolve to the earlier instant.",
      "Verfügbarkeit wird auf dem Server in fester Reihenfolge berechnet: Arbeitszeit, minus Abwesenheiten inklusive Serien, plus zurückgegebene Zeit an einem Datum, minus bestätigte Buchungen zuletzt. So kann zurückgegebene Zeit nie einen gebuchten Termin freigeben. Zeiten werden als lokale Uhrzeit in der IANA-Zeitzone des Freelancers gespeichert; nicht existierende Zeiten bei der Sommerzeitumstellung werden abgelehnt, doppelte Herbstzeiten auf den früheren Zeitpunkt aufgelöst.",
      "La disponibilité est calculée sur le serveur dans un ordre fixe : horaires, moins absences séries comprises, plus temps rendu sur une date, moins réservations confirmées en dernier ; rendre du temps ne peut donc jamais libérer un créneau réservé. Les heures sont stockées en heure locale dans le fuseau IANA du freelance ; les heures inexistantes au passage à l’heure d’été sont refusées et les heures ambiguës d’automne prennent l’instant le plus tôt.",
    ),
  },
  {
    id: "migration-strategy",
    status: "verified",
    label: l10n("Migrations", "Migrationen", "Migrations"),
    title: l10n("Expand–contract migration strategy", "Expand–Contract-Migrationsstrategie", "Stratégie de migration expand–contract"),
    description: l10n(
      "A release only adds structure: new constraints are added NOT VALID and validated without blocking writes, migrations run as a separate job before the API, and tightening ships in a later release. Rollback scripts that would lose data raise an error instead. Evidence: in rehearsal an N−1 bridge image served the newer schema, and the bridge release suite passed 683 of 683.",
      "Ein Release fügt nur Struktur hinzu: Neue Constraints kommen als NOT VALID und werden ohne Schreibsperre validiert, Migrationen laufen als eigener Job vor der API, Verschärfungen folgen in einem späteren Release. Rollback-Skripte, die Daten verlieren würden, brechen mit Fehler ab. Nachweis: Im Probelauf bediente ein N−1-Bridge-Image das neuere Schema, und die Bridge-Suite bestand 683 von 683.",
      "Une version ne fait qu’ajouter de la structure : les nouvelles contraintes arrivent NOT VALID et sont validées sans bloquer les écritures, les migrations tournent comme tâche distincte avant l’API, et le resserrement arrive dans une version ultérieure. Les scripts de retour arrière qui perdraient des données échouent. Preuve : en répétition, une image passerelle N−1 a servi le nouveau schéma, et la suite de l’image passerelle a validé 683 tests sur 683.",
    ),
  },
];
