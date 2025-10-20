// Profile Page - Time Update
function updateTime() {
  const timeElement = document.getElementById("current-time")
  if (timeElement) {
    timeElement.textContent = Date.now()
  }
}

// Initial update on page load
updateTime()

// Update time every 100ms for real-time display
const timeInterval = setInterval(updateTime, 100)

// Contact Form Validation
const contactForm = document.getElementById("contact-form")
if (contactForm) {
  const nameInput = document.getElementById("contact-name")
  const emailInput = document.getElementById("contact-email")
  const subjectInput = document.getElementById("contact-subject")
  const messageInput = document.getElementById("contact-message")
  const successMessage = document.getElementById("success-message")

  // Clear error on input
  ;[nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      const errorElement = document.getElementById(`error-${input.name}`)
      if (errorElement) {
        errorElement.textContent = ""
        errorElement.classList.remove("show")
      }
    })
  })

  // Form submission
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Reset success message
    successMessage.textContent = ""
    successMessage.classList.remove("show")

    // Validate form
    let isValid = true
    const errors = {}

    // Validate name
    if (!nameInput.value.trim()) {
      errors.name = "Full name is required"
      isValid = false
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailInput.value.trim()) {
      errors.email = "Email is required"
      isValid = false
    } else if (!emailRegex.test(emailInput.value)) {
      errors.email = "Please enter a valid email address"
      isValid = false
    }

    // Validate subject
    if (!subjectInput.value.trim()) {
      errors.subject = "Subject is required"
      isValid = false
    }

    // Validate message
    if (!messageInput.value.trim()) {
      errors.message = "Message is required"
      isValid = false
    } else if (messageInput.value.trim().length < 10) {
      errors.message = "Message must be at least 10 characters"
      isValid = false
    }

    // Display errors
    Object.keys(errors).forEach((field) => {
      const errorElement = document.getElementById(`error-${field}`)
      if (errorElement) {
        errorElement.textContent = errors[field]
        errorElement.classList.add("show")
      }
    })

    // If valid, show success message
    if (isValid) {
      successMessage.textContent = "Thank you for your message! I will get back to you soon."
      successMessage.classList.add("show")
      contactForm.reset()
    }
  })
}

// Accessibility: Verify all required data-testid attributes exist
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  if (currentPage === "index.html" || currentPage === "") {
    const requiredTestIds = [
      "test-profile-card",
      "test-user-name",
      "test-user-bio",
      "test-user-time",
      "test-user-avatar",
      "test-user-social-links",
      "test-user-hobbies",
      "test-user-dislikes",
    ]

    requiredTestIds.forEach((testId) => {
      const element = document.querySelector(`[data-testid="${testId}"]`)
      if (!element) {
        console.warn(`[Profile Card] Missing element with data-testid="${testId}"`)
      }
    })
  } else if (currentPage === "contact.html") {
    const requiredTestIds = [
      "test-contact-name",
      "test-contact-email",
      "test-contact-subject",
      "test-contact-message",
      "test-contact-submit",
      "test-contact-error-name",
      "test-contact-error-email",
      "test-contact-error-subject",
      "test-contact-error-message",
      "test-contact-success",
    ]

    requiredTestIds.forEach((testId) => {
      const element = document.querySelector(`[data-testid="${testId}"]`)
      if (!element) {
        console.warn(`[Contact Form] Missing element with data-testid="${testId}"`)
      }
    })
  } else if (currentPage === "about.html") {
    const requiredTestIds = [
      "test-about-page",
      "test-about-bio",
      "test-about-goals",
      "test-about-confidence",
      "test-about-future-note",
      "test-about-extra",
    ]

    requiredTestIds.forEach((testId) => {
      const element = document.querySelector(`[data-testid="${testId}"]`)
      if (!element) {
        console.warn(`[About Page] Missing element with data-testid="${testId}"`)
      }
    })
  }
})
