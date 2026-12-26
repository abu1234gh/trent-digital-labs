
// ==========================================
// TRENT DIGITAL LABS - WEBSITE SETTINGS
// ==========================================

const SITE_EMAIL = "contact.trentlabs@gmail.com";


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}


// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

document.querySelectorAll("[data-year]").forEach(element => {
  element.textContent = new Date().getFullYear();
});


// ==========================================
// CLIENT ENQUIRY FORM
// ==========================================

const quoteForm = document.querySelector("#quote-form");

if (quoteForm) {
  quoteForm.addEventListener("submit", event => {
    event.preventDefault();

    const status = document.querySelector("#form-status");
    const formData = new FormData(quoteForm);
    const fields = Object.fromEntries(formData.entries());

    // Clean up form values
    const getField = (name, fallback = "Not provided") => {
      const value = fields[name]?.toString().trim();
      return value || fallback;
    };

    // Email subject
    const subject = encodeURIComponent(
      "New Website Enquiry | Trent Digital Labs"
    );

    // Professional email layout
    const emailBody = `
Dear Trent Digital Labs,

A new project enquiry has been submitted through the official website.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CLIENT INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Full Name: ${getField("name")}
Business Name: ${getField("business")}
Email Address: ${getField("email")}
Telephone Number: ${getField("phone")}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJECT REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Service Requested: ${getField("service", "Not specified")}
Estimated Budget: ${getField("budget", "Not specified")}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJECT DESCRIPTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${getField("details", "No additional project details provided.")}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NEXT STEPS

Please review the enquiry and contact the client using the details provided above to discuss their requirements and potential next steps.

Kind regards,

Trent Digital Labs
Website Enquiry System

contact.trentlabs@gmail.com
    `.trim();

    const body = encodeURIComponent(emailBody);

    // Open the visitor's default email application
    const mailtoLink =
      `mailto:${SITE_EMAIL}?subject=${subject}&body=${body}`;

    if (status) {
      status.textContent =
        "Your email application should open with your enquiry ready to send.";
    }

    window.location.href = mailtoLink;
  });
}


// ==========================================
// PORTFOLIO FILTERS
// ==========================================
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card[data-category]");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// ==========================================
// BOOKING DEMONSTRATION (NO DATA IS SAVED)
// ==========================================
const bookingForm = document.querySelector("#booking-demo-form");
if (bookingForm) {
  const dateInput = document.querySelector("#demo-date");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 10);
  dateInput.min = localToday;

  bookingForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const service = document.querySelector("#demo-service").value;
    const date = document.querySelector("#demo-date").value;
    const time = document.querySelector("#demo-time").value;
    const name = document.querySelector("#demo-name").value.trim();
    const email = document.querySelector("#demo-email").value.trim();
    const confirmation = document.querySelector("#booking-confirmation");
    confirmation.hidden = false;
    confirmation.innerHTML = `<strong>Sample booking preview</strong><p>Thank you, ${escapeDemoText(name)}. Your example appointment is:</p><ul><li>${escapeDemoText(service)}</li><li>${escapeDemoText(date)} at ${escapeDemoText(time)}</li><li>Confirmation contact: ${escapeDemoText(email)}</li></ul><p class="smallprint">This is a demonstration only. No booking has been submitted or stored.</p>`;
    document.querySelector("#booking-step").textContent = "Preview ready";
    document.querySelector("#booking-status").textContent = "Your sample booking preview is ready below.";
  });
  bookingForm.addEventListener("reset", () => {
    document.querySelector("#booking-confirmation").hidden = true;
    document.querySelector("#booking-step").textContent = "Step 1 of 3";
    document.querySelector("#booking-status").textContent = "";
  });
}

// Escape text inserted into the booking preview.
function escapeDemoText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

// ==========================================
// E-COMMERCE DEMONSTRATION (NO REAL CHECKOUT)
// ==========================================
const basket = [];
const basketItems = document.querySelector("#basket-items");
if (basketItems) {
  const renderBasket = () => {
    const count = basket.reduce((sum, item) => sum + item.quantity, 0);
    const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.querySelector("#basket-count").textContent = `${count} ${count === 1 ? "item" : "items"}`;
    document.querySelector("#basket-total").textContent = `£${total.toFixed(2)}`;
    basketItems.innerHTML = basket.length
      ? basket.map(item => `<div class="basket-line"><span>${escapeDemoText(item.name)} × ${item.quantity}</span><strong>£${(item.price * item.quantity).toFixed(2)}</strong></div>`).join("")
      : '<p class="muted">Your basket is empty.</p>';
  };
  document.querySelectorAll("[data-add-product]").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.addProduct;
      const price = Number(button.dataset.price);
      const existing = basket.find(item => item.name === name);
      if (existing) existing.quantity += 1;
      else basket.push({ name, price, quantity: 1 });
      renderBasket();
      document.querySelector("#shop-status").textContent = `${name} added to the sample basket.`;
    });
  });
  document.querySelector("#checkout-preview").addEventListener("click", () => {
    const hasItems = basket.length > 0;
    document.querySelector("#shop-status").textContent = hasItems
      ? "Checkout preview only — no order is placed and no payment is taken."
      : "Add a sample product before previewing checkout.";
  });
}
