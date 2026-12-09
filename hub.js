// Destination hub page: filter the site cards by tradition.
const filterButtons = document.querySelectorAll(".site-filters button");
const cards = document.querySelectorAll(".site-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    cards.forEach((card) => {
      card.hidden = Boolean(filter) && card.dataset.tradition !== filter;
    });
  });
});
