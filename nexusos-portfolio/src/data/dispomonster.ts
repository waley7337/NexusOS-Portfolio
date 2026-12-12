import { l10n } from "~/i18n/l10n";

export const dispomonster = {
  sampleNote: l10n(
    "Screenshots from the DispoMonster app running locally with sample data.",
    "Aufnahmen aus der lokal laufenden DispoMonster-Anwendung mit Beispieldaten.",
    "Captures de l’application DispoMonster exécutée en local avec des données d’exemple.",
  ),
  screenshots: [
    {
      id: "sign-in",
      title: l10n("Freelancer sign-in", "Anmeldung für Freelancer", "Connexion freelance"),
      caption: l10n(
        "Freelancers sign in to their workspace. This is the entry point to the calendar and profile flows I worked on.",
        "Freelancer melden sich im Arbeitsbereich an. Von hier gelangen sie zu den Kalender- und Profilabläufen, an denen ich gearbeitet habe.",
        "Les freelances se connectent à leur espace. C’est le point d’accès au calendrier et aux parcours de profil auxquels j’ai contribué.",
      ),
    },
    {
      id: "dashboard",
      title: l10n("Freelancer dashboard", "Freelancer-Übersicht", "Tableau de bord freelance"),
      caption: l10n(
        "The signed-in freelancer can review upcoming availability and open the calendar. I worked on the availability rules behind that workflow.",
        "Angemeldete Freelancer sehen ihre nächsten Verfügbarkeiten und öffnen den Kalender. Ich habe an den Regeln hinter diesem Ablauf gearbeitet.",
        "Une fois connecté, le freelance consulte ses disponibilités à venir et ouvre le calendrier. J’ai travaillé sur les règles qui alimentent ce parcours.",
      ),
    },
    {
      id: "calendar",
      title: l10n("Availability calendar", "Verfügbarkeitskalender", "Calendrier des disponibilités"),
      caption: l10n(
        "Freelancers can see available, unavailable, and mixed days at a glance. I built the calendar overview and its day-level status display.",
        "Freelancer sehen verfügbare, gesperrte und teilweise verfügbare Tage auf einen Blick. Ich habe die Übersicht mit dem Status pro Tag umgesetzt.",
        "Les freelances repèrent les jours disponibles, indisponibles ou mixtes. J’ai développé la vue d’ensemble et l’affichage du statut par jour.",
      ),
    },
    {
      id: "recurring-availability",
      title: l10n("Recurring absence series", "Serie wiederkehrender Abwesenheiten", "Série d’absences récurrentes"),
      caption: l10n(
        "Freelancers choose weekdays, per-weekday hours and an optional end, and preview the series before saving. The rule is stored once and expanded on the server.",
        "Freelancer wählen Wochentage, Zeiten je Wochentag und ein optionales Ende und sehen die Serie vor dem Speichern. Die Regel wird einmal gespeichert und auf dem Server berechnet.",
        "Les freelances choisissent les jours, les horaires par jour et une fin facultative, puis prévisualisent la série. La règle est stockée une fois et calculée sur le serveur.",
      ),
    },
    {
      id: "timed-entries",
      title: l10n("Two time blocks on one date", "Zwei Zeitblöcke an einem Tag", "Deux créneaux le même jour"),
      caption: l10n(
        "Freelancers can review and edit each time block separately. I implemented multiple timed entries on one date so the gap between them stays visible.",
        "Freelancer können jeden Zeitblock einzeln prüfen und bearbeiten. Ich habe mehrere Einträge pro Datum umgesetzt, damit die freie Zeit dazwischen sichtbar bleibt.",
        "Les freelances peuvent consulter et modifier chaque créneau séparément. J’ai ajouté plusieurs créneaux par date pour que l’intervalle entre eux reste visible.",
      ),
    },
    {
      id: "availability-exception",
      title: l10n("Availability inside an absence", "Verfügbarkeit innerhalb einer Abwesenheit", "Disponibilité au sein d’une absence"),
      caption: l10n(
        "A freelancer can make 10:00–10:30 available within a longer absence. I worked on restoring only the selected time while keeping the surrounding absence.",
        "Freelancer können 10:00–10:30 innerhalb einer längeren Abwesenheit freigeben. Ich habe daran gearbeitet, nur die gewählte Zeit freizugeben und die übrige Abwesenheit zu erhalten.",
        "Le freelance peut rouvrir le créneau de 10 h à 10 h 30 au sein d’une absence plus longue. J’ai travaillé sur la réouverture de la seule plage choisie.",
      ),
    },
    {
      id: "qualifications",
      title: l10n("Qualifications with a sample catalogue", "Qualifikationen mit Beispielkatalog", "Qualifications avec un catalogue de démonstration"),
      caption: l10n(
        "A freelancer can search and select qualifications. I added this dedicated profile screen. The catalogue shown belongs to the local demo.",
        "Freelancer können Qualifikationen suchen und auswählen. Ich habe diese eigene Profilseite ergänzt. Der gezeigte Katalog gehört zur lokalen Demo.",
        "Le freelance peut rechercher et sélectionner ses qualifications. J’ai ajouté cet écran dédié. Le catalogue affiché provient de la démo locale.",
      ),
    },
    {
      id: "qualification-rates",
      title: l10n("Example rates by qualification", "Beispielpreise nach Qualifikation", "Exemples de tarifs par qualification"),
      caption: l10n(
        "A freelancer can enter an hourly rate and a package price for each selected qualification. I verified the qualifications-to-rates workflow in an isolated signed-in run. The prices shown are fictional.",
        "Freelancer können je Qualifikation einen Stunden- und Paketpreis erfassen. Ich habe den Ablauf von den Qualifikationen bis zu den Preisen in einer isolierten Sitzung geprüft. Die Preise sind fiktiv.",
        "Le freelance peut saisir un tarif horaire et un prix forfaitaire par qualification. J’ai vérifié ce parcours dans une session isolée. Les prix affichés sont fictifs.",
      ),
    },
  ],
};
