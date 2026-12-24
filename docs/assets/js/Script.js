// Show a status message under the contact form ('success', 'error' or '' while sending)
function setFormStatus(form, type, text) {
  const status = form.querySelector(".form-status");
  status.className = type ? `form-status ${type}` : "form-status";
  status.textContent = text;
}

// Form submission
async function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const subject = formData.get("subject").trim();
  const message = formData.get("message").trim();

  // Validate form data
  if (!name || !email || !subject || !message) {
    setFormStatus(form, "error", "Please fill in all fields.");
    return;
  }
  if (!email.includes("@")) {
    setFormStatus(form, "error", "Please enter a valid email address.");
    return;
  }

  // Lock the form while sending so it can't be sent twice or edited mid-send
  const submitButton = form.querySelector(".submit-btn");
  const fields = form.querySelectorAll("input, textarea");
  const buttonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  fields.forEach((field) => {
    field.readOnly = true;
  });
  setFormStatus(form, "", "Sending your message...");

  try {
    // Send form data to Formspree
    const response = await fetch("https://formspree.io/f/mzzgoepk", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });
    if (!response.ok) {
      throw new Error(`Formspree responded with ${response.status}`);
    }

    // Only clear the form once the message has been accepted
    form.reset();
    setFormStatus(
      form,
      "success",
      "Your message was sent. Thanks for reaching out, I'll get back to you as soon as possible!",
    );
  } catch (error) {
    console.error("Contact form failed to send:", error);
    setFormStatus(
      form,
      "error",
      "Your message didn't send, but nothing you typed was lost. Please try again, or email me at porscha.h292@gmail.com.",
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = buttonText;
    fields.forEach((field) => {
      field.readOnly = false;
    });
  }
}
