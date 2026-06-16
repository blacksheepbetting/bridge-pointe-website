const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("assessmentForm");
const message = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Static demo behavior.
    // To make this form actually send leads:
    // 1. Use Wix Forms if building inside Wix, OR
    // 2. Replace this with a Formspree / Netlify Forms endpoint, OR
    // 3. Connect it to your CRM.
    message.textContent = "Thank you. Your request has been captured. Replace this demo behavior with your live form connection.";
    form.reset();
  });
}
