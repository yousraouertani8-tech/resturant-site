

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileNav();
  initMenuTabs();
  initScrollReveal();
  initReservationForm();
  document.getElementById("year").textContent = new Date().getFullYear();
});

function initHeaderScroll() {
  const header = document.getElementById("siteHeader");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 60);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); 
}


function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}


function initMenuTabs() {
  const tabs = Array.from(document.querySelectorAll(".menu-tab"));
  const panels = Array.from(document.querySelectorAll(".menu-panel"));
  const indicator = document.getElementById("tabIndicator");

  function activateTab(tab) {
    const target = tab.dataset.tab; 

    
    tabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("is-active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });


    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === target);
    });

    moveIndicator(tab);
  }

  function moveIndicator(tab) {

    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft - 6}px)`;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab));
  });


  const initialTab = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];

  requestAnimationFrame(() => moveIndicator(initialTab));

  window.addEventListener("resize", () => {
    const activeTab = tabs.find((t) => t.classList.contains("is-active"));
    if (activeTab) moveIndicator(activeTab);
  });
}


function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target); 
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));
}

function initReservationForm() {
  const form = document.getElementById("reserveForm");
  const note = document.getElementById("formNote");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const date = form.date.value;

    if (!name || !date) {
      note.textContent = "Please fill in your name and a date.";
      return;
    }

    note.textContent = `Thanks, ${name}! Your table request for ${date} has been noted — we'll confirm by email shortly.`;
    form.reset();
  });
}
