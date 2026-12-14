
/* =========================================
   MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fermer le menu" : "Ouvrir le menu"
  );
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  });
});


/* =========================================
   DONNÉES DE L'AGENDA
   Dates au format AAAA-MM-JJ
========================================= */

const events = [
  {
    id: 1,
    date: "2026-12-15",
    title: "Conseil municipal",
    time: "20h00",
    category: "municipal",
    categoryLabel: "Vie municipale",
    description: "Séance du conseil municipal de Bois-Colombes.",
    location: "Bois-Colombes"
  },
  {
    id: 2,
    date: "2026-12-19",
    title: "Déchèterie mobile — Place de la Renaissance",
    time: "8h30 – 12h30",
    category: "pratique",
    categoryLabel: "Vie pratique",
    description: "Service de collecte mobile sur la place de la Renaissance.",
    location: "Place de la Renaissance"
  },
  {
    id: 3,
    date: "2026-12-27",
    title: "Don du sang",
    time: "9h00 – 14h00",
    category: "municipal",
    categoryLabel: "Solidarité",
    description: "Rendez-vous solidaire organisé à Bois-Colombes.",
    location: "Bois-Colombes"
  },
  {
    id: 4,
    date: "2027-01-07",
    title: "Déchèterie mobile — Place Mermoz",
    time: "14h00 – 18h30",
    category: "pratique",
    categoryLabel: "Vie pratique",
    description: "Service de collecte mobile sur la place Mermoz.",
    location: "Place Mermoz"
  },
  {
    id: 5,
    date: "2027-01-08",
    title: "Concert : Emily Loizeau",
    time: "20h30",
    category: "culture",
    categoryLabel: "Culture",
    description: "Concert annoncé dans la programmation culturelle de la ville.",
    location: "Bois-Colombes"
  },
  {
    id: 6,
    date: "2027-01-29",
    title: "Le Jeu de l'amour et du hasard",
    time: "20h30",
    category: "culture",
    categoryLabel: "Spectacle",
    description: "Spectacle annoncé dans la programmation culturelle de la ville.",
    location: "Bois-Colombes"
  }
];

const officialAgendaUrl =
  "https://bois-colombes.fr/ville-sportive-et-culturelle/agenda/";


/* =========================================
   ÉLÉMENTS HTML DE L'AGENDA
========================================= */

const calendarMonth = document.getElementById("calendarMonth");
const calendarDays = document.getElementById("calendarDays");
const eventsTitle = document.getElementById("eventsTitle");
const eventsCount = document.getElementById("eventsCount");
const eventsList = document.getElementById("eventsList");

const prevMonthButton = document.getElementById("prevMonth");
const nextMonthButton = document.getElementById("nextMonth");
const clearDateButton = document.getElementById("clearDate");

const filterButtons = document.querySelectorAll(".filter-button");


/* =========================================
   ÉTAT DU CALENDRIER
========================================= */

const today = new Date();

let displayedMonth = new Date(
  today.getFullYear(),
  today.getMonth(),
  1
);

let selectedDate = null;
let activeFilter = "all";


/* =========================================
   OUTILS DE DATE
========================================= */

const frenchMonthFormatter = new Intl.DateTimeFormat("fr-FR", {
  month: "long",
  year: "numeric"
});

const frenchDayFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long"
});

const frenchShortMonthFormatter = new Intl.DateTimeFormat("fr-FR", {
  month: "short"
});

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(date) {
  return frenchDayFormatter.format(date);
}

function isSameDay(dateA, dateB) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  );
}

function isSameMonth(dateA, dateB) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth()
  );
}

function getEventsForMonth(date) {
  return events.filter((event) => {
    return isSameMonth(parseLocalDate(event.date), date);
  });
}

function getEventsForDate(date) {
  return events.filter((event) => {
    return isSameDay(parseLocalDate(event.date), date);
  });
}

function getFilteredEvents(list) {
  if (activeFilter === "all") {
    return list;
  }

  return list.filter((event) => event.category === activeFilter);
}


/* =========================================
   AFFICHAGE DU CALENDRIER
========================================= */

function renderCalendar() {
  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();

  calendarMonth.textContent =
    frenchMonthFormatter.format(displayedMonth);

  const firstDay = new Date(year, month, 1);

  // Le calendrier commence le lundi.
  const mondayOffset = (firstDay.getDay() + 6) % 7;

  const startDate = new Date(year, month, 1 - mondayOffset);

  const monthEvents = getEventsForMonth(displayedMonth);

  const eventDates = new Set(
    monthEvents.map((event) => event.date)
  );

  calendarDays.innerHTML = "";

  // Six semaines pour conserver une grille régulière.
  for (let i = 0; i < 42; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const dateString = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, "0"),
      String(currentDate.getDate()).padStart(2, "0")
    ].join("-");

    const button = document.createElement("button");

    button.type = "button";
    button.className = "calendar-day";
    button.textContent = currentDate.getDate();

    button.setAttribute(
      "aria-label",
      formatDate(currentDate)
    );

    if (!isSameMonth(currentDate, displayedMonth)) {
      button.classList.add("outside-month");
    }

    if (isSameDay(currentDate, today)) {
      button.classList.add("today");
      button.setAttribute("aria-current", "date");
    }

    if (eventDates.has(dateString)) {
      button.classList.add("has-event");
    }

    if (
      selectedDate &&
      isSameDay(currentDate, selectedDate)
    ) {
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }

    button.addEventListener("click", () => {
      selectedDate = new Date(currentDate);

      if (!isSameMonth(currentDate, displayedMonth)) {
        displayedMonth = new Date(
          currentDate.getFullYear(),
          currentDate.getMonth(),
          1
        );
      }

      renderCalendar();
      renderEvents();
    });

    calendarDays.appendChild(button);
  }
}


/* =========================================
   AFFICHAGE DES ÉVÉNEMENTS
========================================= */

function renderEvents() {
  let visibleEvents;

  if (selectedDate) {
    visibleEvents = getEventsForDate(selectedDate);
    eventsTitle.textContent = formatDate(selectedDate);
    clearDateButton.hidden = false;
  } else {
    visibleEvents = getEventsForMonth(displayedMonth);
    eventsTitle.textContent = "Les rendez-vous";
    clearDateButton.hidden = true;
  }

  visibleEvents = getFilteredEvents(visibleEvents);

  // Tri chronologique.
  visibleEvents.sort((a, b) => a.date.localeCompare(b.date));

  eventsCount.textContent = visibleEvents.length;
  eventsList.innerHTML = "";

  if (visibleEvents.length === 0) {
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "empty-events";

    emptyMessage.textContent = selectedDate
      ? "Aucun événement ne correspond à cette date et à ce filtre."
      : "Aucun événement ne correspond à ce filtre pour ce mois.";

    eventsList.appendChild(emptyMessage);
    return;
  }

  visibleEvents.forEach((event) => {
    const eventDate = parseLocalDate(event.date);

    const card = document.createElement("article");
    card.className = "event-card";

    const dateBox = document.createElement("div");
    dateBox.className = "event-date";

    const day = document.createElement("strong");
    day.textContent = eventDate.getDate();

    const month = document.createElement("span");
    month.textContent = frenchShortMonthFormatter
      .format(eventDate)
      .replace(".", "");

    dateBox.append(day, month);

    const content = document.createElement("div");

    const category = document.createElement("span");
    category.className = "event-category";
    category.textContent = event.categoryLabel;

    const title = document.createElement("h4");
    title.textContent = event.title;

    const description = document.createElement("p");
    description.textContent =
      `${event.time} · ${event.location}. ${event.description}`;

    const link = document.createElement("a");
    link.className = "event-link";
    link.href = officialAgendaUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Informations officielles ↗";

    content.append(category, title, description, link);
    card.append(dateBox, content);

    eventsList.appendChild(card);
  });
}


/* =========================================
   NAVIGATION ENTRE LES MOIS
========================================= */

prevMonthButton.addEventListener("click", () => {
  displayedMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() - 1,
    1
  );

  selectedDate = null;

  renderCalendar();
  renderEvents();
});

nextMonthButton.addEventListener("click", () => {
  displayedMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    1
  );

  selectedDate = null;

  renderCalendar();
  renderEvents();
});


/* =========================================
   FILTRES PAR CATÉGORIE
========================================= */

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;

      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute(
        "aria-pressed",
        String(isActive)
      );
    });

    renderEvents();
  });
});


/* =========================================
   RÉINITIALISER LA DATE SÉLECTIONNÉE
========================================= */

clearDateButton.addEventListener("click", () => {
  selectedDate = null;

  renderCalendar();
  renderEvents();
});


/* =========================================
   INITIALISATION DE L'AGENDA
========================================= */

renderCalendar();
renderEvents();


/* =========================================
   ANIMATIONS AU DÉFILEMENT
========================================= */

const revealElements = document.querySelectorAll(
  ".service-card, .project-card, .agenda-panel, .news-card"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}
