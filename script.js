// ========================
// SMOOTH SCROLL CTA
// ========================
document.getElementById("exploreBtn").addEventListener("click", () => {
  document.getElementById("financials").scrollIntoView({ behavior: "smooth" });
});


// ========================
// SCROLL REVEAL — CARDS
// ========================
const revealEls = document.querySelectorAll(".card, .stat-card, .pillar, .fin-table tbody tr");

revealEls.forEach((el, i) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(16px)";
  el.style.transition = `opacity 0.28s ease ${i * 0.04}s, transform 0.28s ease ${i * 0.04}s`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));


// ========================
// CARD BAR WIDTHS (animate in)
// ========================
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector(".card-bar-fill");
      if (fill) {
        const target = fill.style.width;
        fill.style.width = "0%";
        requestAnimationFrame(() => {
          setTimeout(() => { fill.style.width = target; }, 60);
        });
      }
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".card").forEach(c => barObserver.observe(c));


// ========================
// HERO PARALLAX (subtle)
// ========================
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const heroContent = document.querySelector(".hero-content");
  if (heroContent && y < window.innerHeight) {
    heroContent.style.transform = `translateY(${y * 0.18}px)`;
    heroContent.style.opacity = `${1 - y / (window.innerHeight * 0.7)}`;
  }
});


// ========================
// SCROLL HINT FADE OUT
// ========================
window.addEventListener("scroll", () => {
  const hint = document.querySelector(".scroll-hint");
  if (hint) {
    hint.style.opacity = window.scrollY > 80 ? "0" : "1";
    hint.style.transition = "opacity 0.4s ease";
  }
}, { passive: true });