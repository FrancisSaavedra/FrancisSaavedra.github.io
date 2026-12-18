const root = document.documentElement;
root.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

function initYear() {
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
}

function initHeader() {
  const sections = [...document.querySelectorAll("section[data-tone], footer[data-tone]")];
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const progress = document.querySelector("[data-scroll-progress]");
  let ticking = false;

  function update() {
    const y = window.scrollY;
    document.body.classList.toggle("is-scrolled", y > 32);

    let headerTone = "dark";
    const headerProbe = 64;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= headerProbe && rect.bottom > headerProbe) {
        headerTone = section.dataset.tone || "dark";
        break;
      }
    }
    document.body.dataset.tone = headerTone;

    let activeId = "";
    const activeProbe = window.innerHeight * 0.45;
    for (const section of sections) {
      if (!section.id) continue;
      const rect = section.getBoundingClientRect();
      if (rect.top <= activeProbe && rect.bottom > activeProbe) {
        activeId = section.id;
        break;
      }
    }
    navLinks.forEach((link) => {
      const active = link.hash === `#${activeId}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
}

function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) return;

  let lastFocus = null;

  function focusable() {
    return [...menu.querySelectorAll('a[href], button:not([disabled])')];
  }

  const label = toggle.querySelector(".menu-toggle-label");

  function open() {
    lastFocus = document.activeElement;
    menu.removeAttribute("inert");
    menu.setAttribute("aria-hidden", "false");
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    if (label) label.textContent = "Close";
    document.body.classList.add("menu-open");
    window.setTimeout(() => focusable()[0]?.focus(), 80);
  }

  function close({ restoreFocus = true } = {}) {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menu.setAttribute("inert", "");
    toggle.setAttribute("aria-expanded", "false");
    if (label) label.textContent = "Menu";
    document.body.classList.remove("menu-open");
    if (restoreFocus && lastFocus instanceof HTMLElement) lastFocus.focus();
    lastFocus = null;
  }

  toggle.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) close();
    else open();
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => close({ restoreFocus: false }));
  });

  const desktopQuery = window.matchMedia("(min-width: 981px)");
  desktopQuery.addEventListener?.("change", (event) => {
    if (event.matches && menu.classList.contains("is-open")) close({ restoreFocus: false });
  });

  document.addEventListener("keydown", (event) => {
    if (!menu.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== "Tab") return;
    const items = focusable();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function initReveals() {
  const items = [...document.querySelectorAll("[data-reveal]")];
  if (!items.length) return;

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function initSkills() {
  const rows = [...document.querySelectorAll("[data-skill]")];
  const stageGlyph = document.querySelector("[data-stage-glyph]");
  const stageCaption = document.querySelector("[data-stage-caption]");
  if (!rows.length) return;

  function activate(row) {
    rows.forEach((item) => {
      const active = item === row;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    if (stageGlyph) stageGlyph.setAttribute("href", `#glyph-${row.dataset.skill}`);
    if (stageCaption) stageCaption.textContent = row.dataset.caption || "";
  }

  rows.forEach((row) => {
    row.addEventListener("pointerenter", () => activate(row));
    row.addEventListener("focus", () => activate(row));
    row.addEventListener("click", () => activate(row));
  });
}

function initCursor() {
  const label = document.querySelector("[data-cursor-label]");
  if (!label || !finePointer.matches || reducedMotion.matches) return;

  function move(event) {
    label.style.left = `${event.clientX}px`;
    label.style.top = `${event.clientY}px`;
  }

  document.querySelectorAll("[data-cursor]").forEach((zone) => {
    zone.addEventListener("pointerenter", (event) => {
      label.textContent = zone.dataset.cursor || "View";
      label.classList.add("is-visible");
      move(event);
    });
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", () => label.classList.remove("is-visible"));
  });
}

function initMagnetic() {
  if (!finePointer.matches || reducedMotion.matches) return;

  document.querySelectorAll("[data-magnetic]").forEach((element) => {
    const clamp = (value) => Math.max(-6, Math.min(6, value));

    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left - rect.width / 2) * 0.12);
      const y = clamp((event.clientY - rect.top - rect.height / 2) * 0.12);
      element.style.transform = `translate(${x}px, ${y}px)`;
    });

    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

function initCopyEmail() {
  const button = document.querySelector("[data-copy-email]");
  const status = document.querySelector("[data-copy-status]");
  if (!button) return;

  const email = "francis.saavedra6969@gmail.com";
  let resetTimer = 0;

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy command failed");
      }
      button.textContent = "Copied";
      if (status) status.textContent = "Email copied to clipboard.";
    } catch (error) {
      button.textContent = "Copy failed";
      if (status) status.textContent = `Could not copy. The email is ${email}.`;
    }

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.textContent = "Copy email";
      if (status) status.textContent = "";
    }, 2200);
  }

  button.addEventListener("click", copyEmail);
}

async function initScene() {
  const host = document.querySelector("[data-orbital]");
  if (!host) return;
  try {
    const { initOrbital } = await import("./scene.js");
    initOrbital(host);
  } catch (error) {
    host.dataset.webgl = "failed";
    console.warn("3D scene unavailable; keeping the static fallback.", error);
  }
}

initYear();
initHeader();
initMenu();
initReveals();
initSkills();
initCopyEmail();
initCursor();
initMagnetic();
initScene();

reducedMotion.addEventListener?.("change", (event) => {
  if (event.matches) {
    document.querySelectorAll("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
  }
});
