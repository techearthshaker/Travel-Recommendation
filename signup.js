// Email signup (PRD D1). The form posts to the email platform's form endpoint, set as
// "email.endpoint" in content/site.json. The platform sends the confirmation email (double opt-in),
// so nobody is subscribed until they click the link in it. While no endpoint is set, the form stays
// hidden.
//
// Conversion tracking: a "threshold:track" event is dispatched on window. Analytics code can listen for it
// once analytics is chosen; until then nothing is sent anywhere.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function track(name, props) {
  window.dispatchEvent(new CustomEvent("threshold:track", { detail: { name, ...props } }));
}

function setUp(box) {
  const form = box.querySelector("form");
  const endpoint = form.dataset.endpoint;
  if (!endpoint) return;
  box.hidden = false;

  const status = box.querySelector(".signup-status");
  const input = form.querySelector('input[type="email"]');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = input.value.trim();
    if (form.querySelector('input[name="website"]').value) return; // spam trap
    if (!EMAIL.test(email)) {
      status.textContent = "Please enter a valid email address.";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    button.disabled = true;
    status.textContent = "Sending…";

    const body = new URLSearchParams({ [form.dataset.emailField || "email"]: email });
    try {
      // Many email platforms don't allow cross-site reads of the response, so a completed request
      // is treated as success. The platform's confirmation email is the real check.
      await fetch(endpoint, { method: "POST", mode: "no-cors", body });
      form.hidden = true;
      status.textContent =
        "Almost done: check your inbox and click the link to confirm your subscription.";
      track("email_signup", { source: form.dataset.source });
    } catch {
      status.textContent = "Sorry, that didn't work. Please try again in a moment.";
      button.disabled = false;
    }
  });
}

document.querySelectorAll(".signup").forEach(setUp);
