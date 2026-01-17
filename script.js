// script.js

// Function to toggle between light and dark themes
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Apply fade-in effect to cards after page load
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "scale(1)";
    }, index * 300); // stagger the animation for each card
  });
});
