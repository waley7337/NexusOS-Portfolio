import { l10n, type L10n } from "~/i18n/l10n";

type Check = { label: L10n<string>; verified: boolean };

// Each row counts once. Recurrence criteria come from the 30 Nov
// absence-series acceptance matrix. Production checks come from the
// 12 Dec 2026 release record (Gates 3–5). Overall progress counts in-scope
// tasks with pass evidence in the 30 Nov requirements traceability audit.
const recurrence = [
  ["Date bounds", "Datumsgrenzen", "Bornes de dates"],
  ["Frequency", "Häufigkeit", "Fréquence"],
  ["Repeat interval", "Wiederholungsintervall", "Intervalle de répétition"],
  ["Weekday set", "Wochentagsauswahl", "Choix des jours"],
  ["Overnight periods", "Zeiträume über Mitternacht", "Créneaux de nuit"],
  ["Series editing", "Serie bearbeiten", "Modification de série"],
  ["Compatible transition", "Kompatible Umstellung", "Transition compatible"],
  ["Local time zones", "Lokale Zeitzonen", "Fuseaux horaires locaux"],
  ["All-day entries", "Ganztägige Einträge", "Entrées à la journée"],
  ["Bounded expansion", "Begrenzte Berechnung", "Calcul sur une période bornée"],
  ["Single-date restorations", "Ausnahmen für einzelne Termine", "Exceptions à une date"],
  ["Release enablement decision", "Freigabeentscheidung", "Décision d’activation"],
  ["Existing-data backfill", "Übernahme bestehender Daten", "Reprise des données existantes"],
].map(([en, de, fr], index): Check => ({ label: l10n(en, de, fr), verified: index !== 11 }));

const release: Check[] = [
  { label: l10n("Production smoke test", "Smoke-Test in Produktion", "Smoke test en production"), verified: true },
  { label: l10n("Production catalogue provisioned", "Produktivkatalog eingespielt", "Catalogue chargé en production"), verified: true },
  { label: l10n("Signed-in production acceptance", "Abnahme mit Anmeldung in Produktion", "Recette authentifiée en production"), verified: true },
];

export const dispoChecklists = { recurrence, release };

function assessment(id: string, name: L10n<string>, checks: Check[], scope: L10n<string>) {
  const count = checks.filter((check) => check.verified).length;
  return { id, name: name.en, localizedName: name, percent: Math.round(100 * count / checks.length), showRemaining: true, scope };
}

export const dispoProgress = [
  {
    id: "dispomonster",
    name: "DispoMonster",
    localizedName: l10n("DispoMonster: tasks with pass evidence", "DispoMonster: Aufgaben mit bestandenem Nachweis", "DispoMonster : tâches avec preuve de réussite"),
    percent: 32,
    showRemaining: true,
    updatedAt: "2026-11-30",
    updatedLabel: l10n("30 November 2026", "30. November 2026", "30 novembre 2026"),
    scope: l10n(
      "133 of 414 in-scope tasks had pass evidence at the 30 November traceability audit; none of the 18 work packages is formally closed yet. Counted from evidence, not estimated.",
      "133 von 414 Aufgaben im Umfang hatten beim Traceability-Audit am 30. November einen bestandenen Nachweis; keines der 18 Arbeitspakete ist bisher formal abgeschlossen. Gezählt aus Nachweisen, nicht geschätzt.",
      "133 tâches sur 414 du périmètre disposaient d’une preuve de réussite lors de l’audit de traçabilité du 30 novembre ; aucun des 18 lots n’est encore formellement clos. Compté à partir des preuves, non estimé.",
    ),
  },
  assessment("dispomonster-recurrence", l10n("Recurring absences", "Wiederkehrende Abwesenheiten", "Absences récurrentes"), recurrence, l10n(
    "12 of 13 acceptance criteria passed on 30 November. The open criterion is the decision to enable the feature for users.",
    "12 von 13 Abnahmekriterien bestanden am 30. November. Offen ist die Entscheidung, die Funktion für Nutzer freizuschalten.",
    "12 critères sur 13 validés le 30 novembre. Reste la décision d’activer la fonctionnalité pour les utilisateurs.",
  )),
  assessment("dispomonster-release", l10n("Production release, 12 December", "Produktiv-Release, 12. Dezember", "Mise en production du 12 décembre"), release, l10n(
    "Smoke test, catalogue setup and signed-in acceptance passed in production on 12 December 2026. The post-deployment soak test is still pending.",
    "Smoke-Test, Katalogeinrichtung und Abnahme mit Anmeldung bestanden am 12. Dezember 2026 in Produktion. Der Dauertest nach dem Deployment steht noch aus.",
    "Smoke test, mise en place du catalogue et recette authentifiée réussis en production le 12 décembre 2026. Le test d’endurance post-déploiement reste à faire.",
  )),
];
