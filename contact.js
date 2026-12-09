const form = document.getElementById("contact_form");
const statusEl = document.getElementById("formStatus");
const unavailable = document.getElementById("formUnavailable");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setStatus(message, kind) {
  statusEl.textContent = message;
  statusEl.dataset.kind = kind;
}

function validate(data) {
  if (!data.name.trim()) return "Please enter your name.";
  if (!EMAIL_PATTERN.test(data.email.trim())) return "Please enter a valid email address.";
  if (data.message.trim().length < 10) return "Please write a message of at least 10 characters.";
  return "";
}

async function handleSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  // Bots fill in the hidden field; people never see it.
  if (data.website) return;
  delete data.website;

  const error = validate(data);
  if (error) {
    setStatus(error, "error");
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("Sending…", "pending");

  try {
    const response = await fetch(form.dataset.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    form.reset();
    setStatus("Thank you! Your message has been sent.", "success");
  } catch {
    setStatus("Sorry, your message could not be sent. Please try again later.", "error");
  } finally {
    button.disabled = false;
  }
}

if (form) {
  if (form.dataset.endpoint) {
    form.hidden = false;
    form.addEventListener("submit", handleSubmit);
  } else {
    unavailable.hidden = false;
  }
}
