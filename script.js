// Reveal-on-scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Nav border on scroll
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 10);
});

// Mobile menu
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Animated counters
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Bulb theme toggle
const themeToggle = document.getElementById("themeToggle");
const clickMe = document.getElementById("clickMe");
if (localStorage.getItem("theme") === "light") document.body.classList.add("light");
if (localStorage.getItem("theme")) clickMe.classList.add("gone"); // they've found the bulb before
themeToggle.addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  localStorage.setItem("theme", light ? "light" : "dark");
  clickMe.classList.add("gone");
});
// Dismiss the hint once the visitor starts reading, so it never sits over text
window.addEventListener(
  "scroll",
  () => { if (window.scrollY > 60) clickMe.classList.add("gone"); },
  { passive: true }
);
