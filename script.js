/*
  Project:Portfolio Landing Page
  Author: Odujoko Favour Oluwapelumi
  GitHub: https://github.com/Oluwapelumi1234-creator
*/


// ===== Helpers =====
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// ===== Theme Toggle (persist) =====
const themeToggle = $("#theme-toggle");
const body = document.body;

function applySavedTheme(){
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    body.classList.add("dark-mode");
    themeToggle.checked = true;
  }
}
applySavedTheme();

themeToggle?.addEventListener("change", () => {
  if (themeToggle.checked) {
    body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
});

// ===== Mobile Nav =====
const hamburger = $(".hamburger");
const navMenu = $("#nav-menu");
hamburger?.addEventListener("click", () => {
  const active = hamburger.classList.toggle("active");
  navMenu.classList.toggle("show", active);
  hamburger.setAttribute("aria-expanded", active ? "true" : "false");
});
$$(".nav-links a").forEach(a => a.addEventListener("click", () => {
  navMenu.classList.remove("show");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded","false");
}));

// ===== Typing Effect =====
const roles = ["Front‑End Developer", "Web Designer", "AI Builder"];
const typed = $("#typed-role");
let i = 0, j = 0, deleting = false;

function typeLoop() {
    const word = roles[i % roles.length];

    // Update text
    typed.textContent = word.slice(0, j + 1);

    if (!deleting) {
        if (j < word.length - 1) {
            j++;
            setTimeout(typeLoop, 120);
        } else {
            deleting = true;
            setTimeout(typeLoop, 1500); // pause at end of word
        }
    } else {
        if (j > 0) {
            j--;
            setTimeout(typeLoop, 70);
        } else {
            deleting = false;
            i++;
            setTimeout(typeLoop, 200); // short pause before next word
        }
    }
}

if (typed) typeLoop();


// =====  Projects =====
const filterBtns = $$(".filter-btn");
const projectCards = $$(".project-card");
filterBtns.forEach(btn => btn.addEventListener("click", () => {
  filterBtns.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter;
  projectCards.forEach(card => {
    card.style.display = (f === "all" || card.dataset.cat === f) ? "block" : "none";
  });
}));

// ===== Observe / Reveal on Scroll =====
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });
$$(".observe").forEach(el => io.observe(el));

// Animate skill bars when visible
const barIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$(".bar span", entry.target).forEach(span => {
        const lvl = span.dataset.level || "70";
        requestAnimationFrame(() => span.style.width = lvl + "%");
      });
      barIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
$("#skills") && barIO.observe($("#skills"));

// ===== Testimonials Carousel =====
const track = $(".carousel__track");
const slides = $$(".testimonial", track);
const prev = $(".carousel__ctrl.prev");
const next = $(".carousel__ctrl.next");
let idx = 0, autoTimer;

function showSlide(n){
  slides[idx].classList.remove("active");
  idx = (n + slides.length) % slides.length;
  slides[idx].classList.add("active");
}
prev?.addEventListener("click", () => { showSlide(idx-1); resetAuto(); });
next?.addEventListener("click", () => { showSlide(idx+1); resetAuto(); });

function autoPlay(){ autoTimer = setInterval(() => showSlide(idx+1), 4000); }
function resetAuto(){ clearInterval(autoTimer); autoPlay(); }
if (slides.length) autoPlay();

// ===== Contact Form  =====
const form = $("#contact-form");
const statusEl = $("#form-status");
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.textContent = "Sending…";
  try {
    const data = new FormData(form);
    const res = await fetch(form.action, { method: "POST", body: data, headers: { 'Accept': 'application/json' } });
    if (res.ok) {
      form.reset();
      statusEl.textContent = "Thanks! Your message has been sent.";
    } else {
      statusEl.textContent = "Oops, something went wrong. Try again.";
    }
  } catch (err) {
    statusEl.textContent = "Network error. Please try again.";
  }
});

// ===== Back to Top =====
const backToTop = $("#backToTop");
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 600 ? "grid" : "none";
});
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Loader =====
window.addEventListener("load", () => {
  $("#loader").style.display = "none";
  $("#year").textContent = new Date().getFullYear();
});

// ===== Cursor Dot =====
const dot = $("#cursor-dot");
window.addEventListener("mousemove", (e) => {
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
});

console.info(
  "Built by Odujoko Favour Oluwapelumi | GitHub: https://github.com/Oluwapelumi1234-creator"
);
