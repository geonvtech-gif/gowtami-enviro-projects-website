/* =========================================================
   GOWTAMI ENVIRO PROJECTS
   Main Website JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* 1. MOBILE NAVIGATION */

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuButton && navigation) {

    const closeMenu = () => {

      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

      menuButton.textContent = "☰";

    };


    menuButton.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.setAttribute(
        "aria-label",
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );

      menuButton.textContent = isOpen ? "✕" : "☰";

    });


    /* Close menu after clicking a navigation link */

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });


    /* Close mobile menu when switching to desktop width */

    window.addEventListener("resize", () => {

      if (window.innerWidth > 820) {
        closeMenu();
      }

    });

  }


  /* 2. AUTOMATIC COPYRIGHT YEAR */

  document.querySelectorAll("[data-year]").forEach(element => {

    element.textContent = new Date().getFullYear();

  });


  /* 3. WHATSAPP ENQUIRY FORM */

  const enquiryForm = document.querySelector("#enquiryForm");

  if (enquiryForm) {

    enquiryForm.addEventListener("submit", event => {

      event.preventDefault();

      /* Check required fields */

      if (!enquiryForm.reportValidity()) {
        return;
      }


      /* Collect form information */

      const data = new FormData(enquiryForm);


      /* Prepare WhatsApp message */

      const lines = [

        "WEBSITE ENQUIRY - GOWTAMI ENVIRO PROJECTS",

        "",

        "Name: " + (data.get("name") || ""),

        "Company: " + (data.get("company") || ""),

        "Phone: " + (data.get("phone") || ""),

        "Email: " + (data.get("email") || ""),

        "Requirement: " + (data.get("requirement") || ""),

        "Project Details: " + (data.get("details") || "")

      ];


      /* Create WhatsApp URL */

      const message = encodeURIComponent(lines.join("\n"));

      const whatsappURL =
        "https://wa.me/919603281345?text=" + message;


      /* Open WhatsApp */

      const whatsappWindow = window.open(
        whatsappURL,
        "_blank"
      );


      /* Fallback if the browser blocks the new window */

      if (!whatsappWindow) {

        window.location.href = whatsappURL;

      }

    });

  }

});
