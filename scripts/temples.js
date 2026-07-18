// Get current year for footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Get last modified date for footer
const lastModifiedSpan = document.getElementById("last-modified");
if (lastModifiedSpan) {
  lastModifiedSpan.textContent = "Last Modified: " + document.lastModified;
}

// Hamburger menu functionality
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("main-nav");

if (hamburger && nav) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    nav.classList.toggle("open");
  });
}
