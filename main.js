/* =========================================================
   StageFitness - main script (EXTERNAL JAVASCRIPT)
   Every page loads this file with:
   <script src="js/main.js"></script>
   ========================================================= */

// ---------- 1. Put the current year in the footer ----------
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- 2. Mobile menu: show/hide the links ----------
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

// ---------- 3. Greeting that depends on the time of day (Home page) ----------
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();   // 0 to 23
  let message;

  if (hour < 12) {
    message = "Good morning";
  } else if (hour < 17) {
    message = "Good afternoon";
  } else {
    message = "Good evening";
  }

  greeting.textContent = message + ", Comrade! Ready to train?";
}

// ---------- 4. Membership form: show a thank-you message (Membership page) ----------
const joinForm = document.getElementById("join-form");

if (joinForm) {
  joinForm.addEventListener("submit", function (event) {
    // The browser has already checked the "required", "type" and "pattern" rules.
    event.preventDefault();   // stop the page from reloading (we have no server yet)

    const name = document.getElementById("fullname").value;
    const plan = joinForm.querySelector('input[name="plan"]:checked').value;
    const formMessage = document.getElementById("form-message");

    formMessage.textContent = "Thank you, " + name + "! Your " + plan +
      " membership request has been received. Visit the front desk with your ID to activate it.";
    formMessage.hidden = false;   // make the message visible

    joinForm.reset();             // empty the form
  });
}
