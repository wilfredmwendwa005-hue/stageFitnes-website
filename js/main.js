
// StageFitness shared JavaScript

// 1. Display the current year in the footer
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


// 2. Mobile navigation menu
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}


// 3. Greeting based on the time of day (Home page)
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();
  let message;
  let swahiliMessage;

  if (hour < 12) {
    message = "Good morning";
    swahiliMessage = "Habari za asubuhi";
  } else if (hour < 17) {
    message = "Good afternoon";
    swahiliMessage = "Habari za mchana";
  } else {
    message = "Good evening";
    swahiliMessage = "Habari za jioni";
  }

  greeting.innerHTML =
    message + ", Comrade! Ready to train?<br>" + swahiliMessage;
}

// 4. Membership form response (demo only; no server stores the form)
const joinForm = document.getElementById("join-form");

if (joinForm) {
  joinForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullname").value;

    const selectedPlan = joinForm.querySelector(
      'input[name="plan"]:checked'
    );

    const selectedInterests = joinForm.querySelectorAll(
      'input[name="interests"]:checked'
    );

    const interests = Array.from(selectedInterests).map(function (item) {
      return item.value;
    });

    const formMessage = document.getElementById("form-message");

    const interestMessage = interests.length > 0
      ? " You are interested in " + interests.join(", ") + "."
      : " You have not selected any specific classes yet.";

    formMessage.textContent =
      "Thank you, " + name + "! Your " + selectedPlan.value +
      " membership request has been received." +
      interestMessage +
      " Visit the front desk with your ID to activate it.";

    formMessage.hidden = false;

    joinForm.reset();
  });
}
// 5. Dark Mode Toggle
const darkModeButton = document.getElementById("dark-mode-toggle");

if (darkModeButton) {
  darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    darkModeButton.textContent = isDark
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
  });
}
