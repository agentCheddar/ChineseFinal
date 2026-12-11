/* =========================================================
   Qing Dynasty site — interactions
   ========================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open);
});
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", false);
  }
});

/* ---------- Reading progress bar + active nav link ---------- */
const progressBar = document.querySelector(".nav-progress-bar");
const sections = [...document.querySelectorAll("main .section")];
const linkFor = (id) => navLinks.querySelector(`a[href="#${id}"]`);

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = `${(scrollY / max) * 100}%`;

  const probe = innerHeight * 0.35;
  let current = null;
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= probe) current = s.id;
  }
  navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("is-active"));
  if (current) linkFor(current)?.classList.add("is-active");
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal-on-scroll ---------- */
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        revealObs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

/* ---------- Count-up numbers (data-count, optional data-suffix) ---------- */
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || "";
  // Years (e.g. 1853) shouldn't get a thousands separator
  const fmt = (n) => (target >= 1000 && target <= 2100 ? String(n) : n.toLocaleString());
  if (reduceMotion) { el.textContent = fmt(target) + suffix; return; }
  const dur = 1400;
  const t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.round(target * eased)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
const countObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        countUp(en.target);
        countObs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll("[data-count]").forEach((el) => countObs.observe(el));

/* ---------- Scrolly timeline ---------- */
const START = 1616, END = 1912;
const steps = [...document.querySelectorAll(".step")];
const tl = {
  type: document.getElementById("tl-type"),
  year: document.getElementById("tl-year"),
  name: document.getElementById("tl-name"),
  img: document.getElementById("tl-img"),
  fill: document.getElementById("tl-bar-fill"),
};
let activeStep = null;

function setActiveStep(step) {
  if (step === activeStep) return;
  activeStep?.classList.remove("is-active");
  activeStep = step;
  step.classList.add("is-active");

  const { type, year, name, img } = step.dataset;
  tl.type.textContent = type === "leader" ? "皇帝 · Leader" : "事件 · Event";
  tl.year.textContent = year;
  tl.name.textContent = name;
  tl.fill.style.width = `${((year - START) / (END - START)) * 100}%`;

  // Fade the image placeholder out/in. When you add real images, give each
  // step a data-src and set tl.img's src here instead.
  tl.img.classList.add("is-swapping");
  setTimeout(() => {
    tl.img.dataset.label = img;
    tl.img.classList.remove("is-swapping");
  }, 200);
}

// A step becomes active when it crosses the middle of the viewport
const stepObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setActiveStep(en.target); });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);
steps.forEach((s) => stepObs.observe(s));
setActiveStep(steps[0]);

// Filters: All / Leaders / Events
document.querySelectorAll(".tl-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tl-filter").forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    steps.forEach((s) => s.classList.toggle("is-hidden", f !== "all" && s.dataset.type !== f));
    const firstVisible = steps.find((s) => !s.classList.contains("is-hidden"));
    if (firstVisible) setActiveStep(firstVisible);
    document.getElementById("timeline").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });
});

/* ---------- Kangxi tabs ---------- */
const tabs = [...document.querySelectorAll(".tab")];
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on);
      document.getElementById(t.dataset.tab).classList.toggle("is-active", on);
    });
  });
});

/* ---------- Dynasty comparison ----------
   Edit this object to fill in your comparison content.
------------------------------------------- */
const ASPECTS = [
  ["年代", "Dates"],
  ["统治民族", "Ruling people"],
  ["首都", "Capital"],
  ["政府", "Government"],
  ["对外政策", "Foreign policy"],
  ["文化特点", "Culture"],
  ["怎么结束", "How it ended"],
];

const QING = [
  "1644 – 1912",
  "满族 Manchu — [Placeholder]",
  "北京 Beijing",
  "[Placeholder] e.g. Manchu-Han dual appointments, Grand Council (军机处)",
  "[Placeholder]",
  "[Placeholder]",
  "辛亥革命 Xinhai Revolution, 1912",
];

const COMPARE = {
  ming: {
    label: "明 Ming",
    rows: ["1368 – 1644", "汉族 Han Chinese", "南京 → 北京 Nanjing → Beijing", "[Placeholder]", "[Placeholder] e.g. Zheng He voyages, then restriction", "[Placeholder]", "[Placeholder] Li Zicheng takes Beijing"],
  },
  yuan: {
    label: "元 Yuan",
    rows: ["1271 – 1368", "蒙古族 Mongol", "大都 Dadu (Beijing)", "[Placeholder]", "[Placeholder]", "[Placeholder]", "[Placeholder] Red Turban Rebellion"],
  },
  tang: {
    label: "唐 Tang",
    rows: ["618 – 907", "汉族 Han Chinese", "长安 Chang'an", "[Placeholder]", "[Placeholder] e.g. Silk Road", "[Placeholder]", "[Placeholder]"],
  },
  han: {
    label: "汉 Han",
    rows: ["前206 – 220 (206 BCE – 220 CE)", "汉族 Han Chinese", "长安 / 洛阳 Chang'an / Luoyang", "[Placeholder]", "[Placeholder]", "[Placeholder]", "[Placeholder]"],
  },
};

const ctBody = document.getElementById("ct-body");
const ctOtherName = document.getElementById("ct-other-name");

function renderCompare(key) {
  const d = COMPARE[key];
  ctOtherName.textContent = d.label;
  ctBody.innerHTML = ASPECTS.map(
    ([zh, en], i) => `
      <div class="ct-row" style="animation-delay:${i * 40}ms">
        <div>${zh} <small style="font-weight:400;opacity:.6">${en}</small></div>
        <div>${QING[i]}</div>
        <div>${d.rows[i]}</div>
      </div>`
  ).join("");
}

document.querySelectorAll(".pick").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pick").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderCompare(btn.dataset.dyn);
  });
});
renderCompare("ming");

/* ---------- Foreign relations flip cards ---------- */
document.querySelectorAll(".flip").forEach((card) => {
  card.addEventListener("click", () => {
    card.setAttribute("aria-pressed", card.getAttribute("aria-pressed") !== "true");
  });
});
