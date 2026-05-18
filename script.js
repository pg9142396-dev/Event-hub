const events = [
  {
    id: "design-future-summit",
    title: "Design Future Summit",
    category: "Conference",
    date: "2026-06-12",
    time: "10:00 AM",
    venue: "Grand Convention Center",
    organizer: "Creative Guild",
    price: "From $79",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=82",
    description:
      "A full-day conference covering product design, design systems, accessibility, and the future of digital experiences.",
    featured: true,
    trending: true
  },
  {
    id: "night-pulse-festival",
    title: "Night Pulse Festival",
    category: "Music",
    date: "2026-06-15",
    time: "7:30 PM",
    venue: "Riverfront Arena",
    organizer: "Pulse Live",
    price: "From $45",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=82",
    description:
      "An outdoor music festival with live bands, visual performances, food courts, and late-night DJ sets.",
    featured: true,
    trending: true
  },
  {
    id: "startup-pitch-lab",
    title: "Startup Pitch Lab",
    category: "Business",
    date: "2026-06-18",
    time: "2:00 PM",
    venue: "Venture House",
    organizer: "Founders Forum",
    price: "Free",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=82",
    description:
      "Founders pitch to mentors and investors, receive live feedback, and connect with early-stage startup operators.",
    featured: true,
    trending: true
  },
  {
    id: "modern-art-walk",
    title: "Modern Art Walk",
    category: "Art",
    date: "2026-06-21",
    time: "11:00 AM",
    venue: "Downtown Gallery District",
    organizer: "City Arts Council",
    price: "$20",
    image: "https://images.unsplash.com/photo-1531913764164-f85c52e6e654?auto=format&fit=crop&w=1000&q=82",
    description:
      "A guided gallery walk featuring contemporary artists, pop-up installations, and collector conversations.",
    featured: false,
    trending: true
  },
  {
    id: "code-and-coffee",
    title: "Code & Coffee Workshop",
    category: "Workshop",
    date: "2026-06-24",
    time: "9:30 AM",
    venue: "Makerspace Studio",
    organizer: "Dev Circle",
    price: "$35",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=82",
    description:
      "A practical frontend workshop where beginners build a responsive landing page with guided support.",
    featured: false,
    trending: false
  },
  {
    id: "wellness-weekend",
    title: "Wellness Weekend",
    category: "Wellness",
    date: "2026-06-27",
    time: "8:00 AM",
    venue: "Lakeside Park",
    organizer: "Balance Collective",
    price: "$25",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=82",
    description:
      "Morning yoga, guided meditation, nutrition sessions, and restorative wellness activities by the lake.",
    featured: false,
    trending: false
  }
];

const state = {
  query: "",
  category: "All",
  view: "grid"
};

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const searchInput = document.querySelector("#search-input");
const categoryFilters = document.querySelector("#category-filters");
const eventsOutput = document.querySelector("#events-output");
const featuredEvents = document.querySelector("#featured-events");
const emptyState = document.querySelector("#empty-state");
const calendarBoard = document.querySelector("#calendar-board");
const dialog = document.querySelector("#event-dialog");

const formatDate = (dateString) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));

const getDateParts = (dateString) => {
  const date = new Date(`${dateString}T00:00:00`);
  return {
    day: date.getDate(),
    month: new Intl.DateTimeFormat("en", { month: "short" }).format(date)
  };
};

function eventCardTemplate(event) {
  const date = getDateParts(event.date);

  return `
    <article class="event-card reveal">
      <img src="${event.image}" alt="${event.title}">
      <div class="event-card-body">
        <div class="event-card-top">
          <span class="pill">${event.category}</span>
          <div class="event-date"><span>${date.month}</span>${date.day}</div>
        </div>
        <h3>${event.title}</h3>
        <p>${event.venue} - ${event.time}</p>
        <button class="button primary" type="button" data-detail="${event.id}">View details</button>
      </div>
    </article>
  `;
}

function getFilteredEvents() {
  const query = state.query.trim().toLowerCase();

  return events.filter((event) => {
    const matchesCategory = state.category === "All" || event.category === state.category;
    const searchable = `${event.title} ${event.category} ${event.venue} ${event.organizer}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
}

function renderFeaturedEvents() {
  featuredEvents.innerHTML = events
    .filter((event) => event.trending)
    .slice(0, 3)
    .map(eventCardTemplate)
    .join("");
}

function renderCategories() {
  const categories = ["All", ...new Set(events.map((event) => event.category))];

  categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button class="category-chip ${category === state.category ? "is-active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `
    )
    .join("");
}

function renderEvents() {
  const filtered = getFilteredEvents();
  emptyState.hidden = filtered.length > 0;

  if (state.view === "timeline") {
    eventsOutput.className = "timeline-list";
    eventsOutput.innerHTML = filtered
      .map(
        (event) => `
          <article class="timeline-item reveal">
            <div class="timeline-date">${formatDate(event.date)}<br>${event.time}</div>
            <div class="timeline-content">
              <span class="pill">${event.category}</span>
              <h3>${event.title}</h3>
              <p>${event.venue} - Organized by ${event.organizer}</p>
              <button class="button primary" type="button" data-detail="${event.id}">View details</button>
            </div>
          </article>
        `
      )
      .join("");
  } else if (state.view === "calendar") {
    eventsOutput.className = "calendar-board";
    eventsOutput.innerHTML = buildCalendar(filtered);
  } else {
    eventsOutput.className = "event-grid";
    eventsOutput.innerHTML = filtered.map(eventCardTemplate).join("");
  }

  revealVisibleItems();
}

function buildCalendar(calendarEvents = events) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const header = days.map((day) => `<div class="calendar-cell header">${day}</div>`).join("");
  const cells = Array.from({ length: 30 }, (_, index) => {
    const day = index + 1;
    const dayEvents = calendarEvents.filter((event) => new Date(`${event.date}T00:00:00`).getDate() === day);
    return `
      <div class="calendar-cell">
        <time datetime="2026-06-${String(day).padStart(2, "0")}">${day}</time>
        ${dayEvents
        .map(
          (event) => `
              <button class="calendar-event" type="button" data-detail="${event.id}">
                ${event.title}
              </button>
            `
        )
        .join("")}
      </div>
    `;
  }).join("");

  return header + cells;
}

function renderCalendarSection() {
  calendarBoard.innerHTML = buildCalendar(events);
}

function openEventDetails(id) {
  const event = events.find((item) => item.id === id);
  if (!event || !dialog) return;

  dialog.querySelector("#dialog-image").src = event.image;
  dialog.querySelector("#dialog-image").alt = event.title;
  dialog.querySelector("#dialog-category").textContent = event.category;
  dialog.querySelector("#dialog-title").textContent = event.title;
  dialog.querySelector("#dialog-description").textContent = event.description;
  dialog.querySelector("#dialog-date").textContent = `${formatDate(event.date)} at ${event.time}`;
  dialog.querySelector("#dialog-venue").textContent = event.venue;
  dialog.querySelector("#dialog-organizer").textContent = event.organizer;
  dialog.querySelector("#dialog-price").textContent = event.price;

  document.body.classList.add("dialog-open");
  dialog.showModal();
}

function revealVisibleItems() {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
}

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

themeToggle?.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.querySelector("span").textContent = dark ? "Light" : "Dark";
});

searchInput?.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderEvents();
});

categoryFilters?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCategories();
  renderEvents();
});

document.querySelector(".view-switcher")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (!button) return;
  state.view = button.dataset.view;
  document.querySelectorAll(".view-button").forEach((viewButton) => {
    viewButton.classList.toggle("is-active", viewButton === button);
  });
  renderEvents();
});

document.addEventListener("click", (event) => {
  const detailButton = event.target.closest("[data-detail]");
  if (detailButton) {
    openEventDetails(detailButton.dataset.detail);
  }
});

dialog?.querySelector(".dialog-close")?.addEventListener("click", () => {
  dialog.close();
});

dialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});

document.querySelector(".host-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector(".form-status").textContent = "Thanks. Your event submission is ready for review.";
  form.reset();
});

renderFeaturedEvents();
renderCategories();
renderEvents();
renderCalendarSection();
revealVisibleItems();
