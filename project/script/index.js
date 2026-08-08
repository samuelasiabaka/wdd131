// Hamburger Toggle
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  const isExpanded = mainNav.classList.toggle("active");
  navToggle.setAttribute("aria-expanded", isExpanded);
});

// Current Year
document.getElementById("year").textContent = new Date().getFullYear();

// Animated Stat Counters
const statNumbers = document.querySelectorAll(".stat-number");
const animateCounter = (element) => {
  const target = parseInt(element.getAttribute("data-target"));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const update = () => {
    current += step;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(update);
    } else {
      element.textContent = target + (target >= 200 ? "+" : "");
    }
  };
  update();
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

statNumbers.forEach((stat) => observer.observe(stat));
