"use strict";

document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 800px)").matches) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const slides = Array.from(document.querySelectorAll("[data-slide]"));
const slideCount = document.querySelector("[data-slide-count]");
let activeSlide = 0;

function showSlide(index) {
  if (slides.length === 0) return;
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== activeSlide;
  });
  if (slideCount) slideCount.textContent = String(activeSlide + 1);
}

document.querySelector("[data-slide-prev]")?.addEventListener("click", () => showSlide(activeSlide - 1));
document.querySelector("[data-slide-next]")?.addEventListener("click", () => showSlide(activeSlide + 1));

const bookingForm = document.querySelector("[data-booking-form]");
const arrivalInput = document.querySelector("[data-arrival]");
const departureInput = document.querySelector("[data-departure]");
const formStatus = document.querySelector("[data-form-status]");

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

if (arrivalInput instanceof HTMLInputElement && departureInput instanceof HTMLInputElement) {
  const today = formatLocalDate(new Date());
  arrivalInput.min = today;
  departureInput.min = today;

  arrivalInput.addEventListener("change", () => {
    departureInput.min = arrivalInput.value || today;
    if (departureInput.value && departureInput.value <= arrivalInput.value) {
      departureInput.value = "";
    }
  });
}

if (bookingForm instanceof HTMLFormElement && formStatus) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    if (arrivalInput instanceof HTMLInputElement && departureInput instanceof HTMLInputElement &&
        departureInput.value <= arrivalInput.value) {
      departureInput.setCustomValidity("Avresedatumet måste vara efter ankomstdatumet.");
      departureInput.reportValidity();
      departureInput.addEventListener("input", () => departureInput.setCustomValidity(""), { once: true });
      return;
    }

    const nameInput = bookingForm.elements.namedItem("name");
    const guestName = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : "";
    formStatus.textContent = `Tack${guestName ? `, ${guestName}` : ""}! Din förfrågan är klar att skickas.`;
  });
}
