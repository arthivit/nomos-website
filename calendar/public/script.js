
/* =====================================================
   PHILONOMOSIAN SOCIETY — NAVIGATION
   ===================================================== */

// Automatically update copyright year.
document.getElementById("year").textContent = new Date().getFullYear();

const navMenus = document.querySelectorAll(".nav-menu");

// Toggle dropdown on click/tap.
navMenus.forEach((menu) => {
  const summary = menu.querySelector("summary");

  summary.addEventListener("click", (event) => {
    event.preventDefault();

    // Close other dropdowns.
    navMenus.forEach((otherMenu) => {
      if (otherMenu !== menu) {
        otherMenu.removeAttribute("open");
      }
    });

    // Toggle the selected dropdown.
    menu.toggleAttribute("open");
  });
});

// Close dropdowns when clicking outside navigation.
document.addEventListener("click", (event) => {
  navMenus.forEach((menu) => {
    if (!menu.contains(event.target)) {
      menu.removeAttribute("open");
    }
  });
});

// Close dropdowns with Escape.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navMenus.forEach((menu) => {
      menu.removeAttribute("open");
    });
  }
});
