// Get the current year using the Date object
const currentYear = new Date().getFullYear();

// Output the copyright year in the footer's first paragraph
document.getElementById("current-year").textContent = currentYear;

// Output the date the document was last modified in the second paragraph
document.getElementById("lastModified").textContent =
  "Last Modification: " + document.lastModified;
