// Booking position A/B test v1 (docs/experiments.md). The variant is chosen by an inline script in
// <head> (BOOKING_AB_SCRIPT in scripts/build-site.js) before the page is drawn; this file only
// reports what happened, as "threshold:track" events that analytics code can listen for:
//   experiment_assigned  every page view in the test (the denominator)
//   experiment_view      the reader scrolled the booking module into view
//   booking_click        the reader clicked a partner link in the module
// Nothing is stored on the reader's device.
(() => {
  const variant = document.documentElement.dataset.bookingPosition;
  const module = variant && document.querySelector(`[data-ab-slot="${variant}"]`);
  if (!module) return;

  const track = (name, props = {}) =>
    window.dispatchEvent(
      new CustomEvent("threshold:track", {
        detail: {
          name,
          experiment: "booking-position",
          variant,
          page: location.pathname,
          ...props,
        },
      }),
    );

  track("experiment_assigned");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          track("experiment_view");
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(module);
  }

  module.addEventListener("click", (event) => {
    const link = event.target.closest("a[rel~='sponsored']");
    if (link) track("booking_click", { pos: new URL(link.href).searchParams.get("pos") });
  });
})();
