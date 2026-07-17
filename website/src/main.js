import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./style.css";
import { initHero3D } from "./hero3d.js";

// ——— 3D hero ———
initHero3D(document.getElementById("hero-canvas"));

// ——— sticky nav border ———
const nav = document.querySelector(".nav");
addEventListener(
  "scroll",
  () => nav.classList.toggle("is-scrolled", scrollY > 8),
  { passive: true }
);

// ——— mobile menu ———
const toggle = document.querySelector(".nav__toggle");
const mobileMenu = document.getElementById("mobile-menu");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  mobileMenu.hidden = open;
  mobileMenu.classList.toggle("is-open", !open);
});
mobileMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) toggle.click();
});

// ——— scroll reveals with stagger ———
const reveals = [...document.querySelectorAll(".reveal")];
const groups = new Map();
for (const el of reveals) {
  const parent = el.parentElement;
  if (!groups.has(parent)) groups.set(parent, []);
  const siblings = groups.get(parent);
  el.style.setProperty("--reveal-delay", `${Math.min(siblings.length * 70, 420)}ms`);
  siblings.push(el);
}

const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
reveals.forEach((el) => io.observe(el));

// also mark section containers (drives result-bar fills)
const sections = document.querySelectorAll(".result, .section");
const io2 = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io2.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.2 }
);
sections.forEach((el) => io2.observe(el));

// ——— count-up hero stats ———
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const counters = document.querySelectorAll("[data-count]");
const io3 = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      io3.unobserve(entry.target);
      const el = entry.target;
      const target = Number(el.dataset.count);
      if (reduceMotion) {
        el.textContent = String(target);
        continue;
      }
      const start = performance.now();
      const dur = 1400;
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    }
  },
  { threshold: 0.6 }
);
counters.forEach((el) => io3.observe(el));
