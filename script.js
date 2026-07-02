window.addEventListener("load", () => {
  const loader = document.getElementById("preloader");
  loader.style.opacity = "0";
  setTimeout(() => loader.style.display = "none", 450);
});

const topBtn = document.getElementById("topBtn");
const themeBtn = document.getElementById("themeBtn");
const hiBtn = document.getElementById("hiBtn");
const enBtn = document.getElementById("enBtn");
const form = document.getElementById("appointmentForm");
const msg = document.getElementById("formMsg");

let currentLang = localStorage.getItem("siteLang") || "hi";
let currentTheme = localStorage.getItem("siteTheme") || "day";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("siteLang", lang);

  document.querySelectorAll("[data-hi]").forEach(el => {
    el.innerText = el.getAttribute(`data-${lang}`);
  });

  if (lang === "hi") {
    hiBtn.classList.add("active");
    enBtn.classList.remove("active");
    document.documentElement.lang = "hi";
  } else {
    enBtn.classList.add("active");
    hiBtn.classList.remove("active");
    document.documentElement.lang = "en";
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem("siteTheme", theme);

  if (theme === "night") {
    document.body.classList.add("night-mode");
    document.body.classList.remove("day-mode");
    themeBtn.innerHTML = '<i class="bi bi-brightness-high"></i>';
  } else {
    document.body.classList.add("day-mode");
    document.body.classList.remove("night-mode");
    themeBtn.innerHTML = '<i class="bi bi-moon-stars"></i>';
  }
}

hiBtn.addEventListener("click", () => applyLanguage("hi"));
enBtn.addEventListener("click", () => applyLanguage("en"));

themeBtn.addEventListener("click", () => {
  applyTheme(currentTheme === "day" ? "night" : "day");
});

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 450 ? "block" : "none";
  const nav = document.querySelector(".custom-nav");
  nav.style.padding = window.scrollY > 80 ? "9px 0" : "14px 0";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.querySelector(".navbar-collapse");
    if (menu.classList.contains("show")) {
      new bootstrap.Collapse(menu).toggle();
    }
  });
});

/*
  IMPORTANT EMAIL SETUP:
  Browser JavaScript direct Gmail par email send nahi kar sakta.
  Isliye is form me EmailJS use kiya gaya hai.

  Steps:
  1. https://www.emailjs.com par free account banaye.
  2. Gmail service connect kare.
  3. Email template banaye.
  4. Niche apna Public Key, Service ID aur Template ID paste kare.
*/

const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";
const RECEIVER_EMAIL = "shahbaj1905@gmail.com";

if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const submitBtn = form.querySelector(".submit-btn");
  submitBtn.disabled = true;

  msg.innerText = currentLang === "hi"
    ? "कृपया प्रतीक्षा करें, appointment request भेजी जा रही है..."
    : "Please wait, sending appointment request...";

  const templateParams = {
    to_email: RECEIVER_EMAIL,
    patient_name: document.getElementById("patientName").value,
    patient_phone: document.getElementById("patientPhone").value,
    patient_problem: document.getElementById("patientProblem").value,
    appointment_date: document.getElementById("appointmentDate").value,
    patient_message: document.getElementById("patientMessage").value,
    submitted_at: new Date().toLocaleString()
  };

  if (
    EMAILJS_PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY" ||
    EMAILJS_SERVICE_ID === "YOUR_EMAILJS_SERVICE_ID" ||
    EMAILJS_TEMPLATE_ID === "YOUR_EMAILJS_TEMPLATE_ID"
  ) {
    msg.innerText = currentLang === "hi"
      ? "EmailJS keys add नहीं हैं। पहले script.js में Public Key, Service ID और Template ID डालें."
      : "EmailJS keys are missing. Add Public Key, Service ID and Template ID in script.js first.";
    submitBtn.disabled = false;
    return;
  }

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(function() {
      msg.innerText = currentLang === "hi"
        ? "Thank you! आपकी appointment request email पर भेज दी गई है."
        : "Thank you! Your appointment request has been sent by email.";
      form.reset();
    })
    .catch(function(error) {
      console.error("EmailJS Error:", error);
      msg.innerText = currentLang === "hi"
        ? "Email भेजने में समस्या हुई। कृपया बाद में फिर कोशिश करें या call करें."
        : "There was a problem sending the email. Please try again or call directly.";
    })
    .finally(function() {
      submitBtn.disabled = false;
    });
});

applyLanguage(currentLang);
applyTheme(currentTheme);
