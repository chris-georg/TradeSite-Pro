// Header scroll animation
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  const scrollPosition = window.scrollY;

  if (scrollPosition > 50) {
    header.classList.add("visible");
  } else {
    header.classList.remove("visible");
  }
});

// Hamburger menu functionality
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", function () {
  navMenu.classList.toggle("active");
  hamburger.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Template filtering functionality
document.addEventListener("DOMContentLoaded", function () {
  const categoryButtons = document.querySelectorAll(".category-btn");
  const cards = document.querySelectorAll(".card");

  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      categoryButtons.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      const category = this.getAttribute("data-category");

      // Show/hide cards based on category
      cards.forEach((card) => {
        if (category === "all" || card.classList.contains(category)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});

// Simple 3D animation for hero section
const canvas = document.getElementById("heroCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Create floating particles
const particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.5,
    speedY: (Math.random() - 0.5) * 0.5,
    color: `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(
      Math.random() * 100 + 155
    )}, ${Math.floor(Math.random() * 255)}, ${Math.random() * 0.5 + 0.2})`,
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    // Wrap around edges
    if (particle.x < 0) particle.x = canvas.width;
    if (particle.x > canvas.width) particle.x = 0;
    if (particle.y < 0) particle.y = canvas.height;
    if (particle.y > canvas.height) particle.y = 0;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fillStyle = particle.color;
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

// Form Submission with Formspree (No Redirect)
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMessage");

form.addEventListener("submit", async function (e) {
  e.preventDefault(); // Prevent default form submission

  // Add loading state
  const submitBtn = form.querySelector(".submit-btn");
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  try {
    // Create FormData object manually since inputs don't have name attributes
    const formData = new FormData();

    // Get values from form fields
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Add data to FormData with proper field names
    formData.append("name", name);
    formData.append("email", email);
    formData.append("_replyto", email); // For Formspree auto-reply
    formData.append("subject", subject);
    formData.append("message", message);
    formData.append("_subject", `${subject}`); // Email subject

    // IMPORTANT: Use your actual Formspree endpoint
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkgdzgwa";

    // Submit to Formspree
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    const responseData = await response.json();

    if (response.ok) {
      // Success
      successMsg.style.display = "block";
      form.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 5000);

      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      console.log("Form submitted successfully:", responseData);
    } else {
      // Handle Formspree errors
      throw new Error(responseData.error || "Form submission failed");
    }
  } catch (error) {
    console.error("Form submission error:", error);

    // Show detailed error message
    alert(
      `Sorry, there was an error: ${error.message}\n\nPlease try again or call us directly.`
    );

    // Reset button state
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// Update copyright year
const yearElement = document.getElementById("copyright-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
