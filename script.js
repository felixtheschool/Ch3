// script.js

// -------------------------
// 1. Project gallery toggle
// -------------------------
const toggleButtons = document.querySelectorAll(".toggle-details");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const project = button.closest(".project");
    const details = project.querySelector(".project-details");
    const isHidden = details.hasAttribute("hidden");

    if (isHidden) {
      details.removeAttribute("hidden");
      button.textContent = "Hide Details";
    } else {
      details.setAttribute("hidden", "");
      button.textContent = "Show Details";
    }
  });
});

// -------------------------
// 2. Contact form validation
// -------------------------
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const successMessage = document.getElementById("form-success");

  contactForm.addEventListener("submit", (event) => {
    // always assume invalid, prevent first
    event.preventDefault();

    // clear previous success
    successMessage.hidden = true;

    // run validations
    const isNameValid = validateName(nameInput);
    const isEmailValid = validateEmail(emailInput);
    const isMessageValid = validateMessage(messageInput);

    const formIsValid = isNameValid && isEmailValid && isMessageValid;

    if (formIsValid) {
      // here you'd normally send it (fetch, etc.)
      contactForm.reset();
      successMessage.hidden = false;
    }
  });
}

// ----------
// Validators
// ----------
function showError(inputEl, message) {
  const formControl = inputEl.closest(".form-control");
  const errorMessage = formControl.querySelector(".error-message");
  errorMessage.textContent = message;
  inputEl.setAttribute("aria-invalid", "true");
}

function clearError(inputEl) {
  const formControl = inputEl.closest(".form-control");
  const errorMessage = formControl.querySelector(".error-message");
  errorMessage.textContent = "";
  inputEl.removeAttribute("aria-invalid");
}

function validateName(inputEl) {
  const value = inputEl.value.trim();
  if (value.length < 2) {
    showError(inputEl, "Please enter your name (at least 2 characters).");
    return false;
  }
  clearError(inputEl);
  return true;
}

function validateEmail(inputEl) {
  const value = inputEl.value.trim();
  // very simple email pattern for this step
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    showError(inputEl, "Email is required.");
    return false;
  }

  if (!emailPattern.test(value)) {
    showError(inputEl, "Please enter a valid email (e.g. you@example.com).");
    return false;
  }

  clearError(inputEl);
  return true;
}

function validateMessage(inputEl) {
  const value = inputEl.value.trim();
  if (value.length < 10) {
    showError(inputEl, "Message should be at least 10 characters.");
    return false;
  }
  clearError(inputEl);
  return true;
}
