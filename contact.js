// Contact form validation and submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm")
  if (!form) return

  const fields = {
    fullName: {
      element: document.getElementById("fullName"),
      errorElement: document.getElementById("fullName-error"),
      validate: (value) => value.trim().length > 0,
      errorMessage: "Full name is required",
    },
    email: {
      element: document.getElementById("email"),
      errorElement: document.getElementById("email-error"),
      validate: (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(value)
      },
      errorMessage: "Please enter a valid email address",
    },
    subject: {
      element: document.getElementById("subject"),
      errorElement: document.getElementById("subject-error"),
      validate: (value) => value.trim().length > 0,
      errorMessage: "Subject is required",
    },
    message: {
      element: document.getElementById("message"),
      errorElement: document.getElementById("message-error"),
      validate: (value) => value.trim().length >= 10,
      errorMessage: "Message must be at least 10 characters long",
    },
  }

  // Clear error on input
  Object.values(fields).forEach((field) => {
    field.element.addEventListener("input", () => {
      field.errorElement.textContent = ""
      field.errorElement.classList.remove("show")
      field.element.classList.remove("error")
    })
  })

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault()

    let isValid = true
    const successMessage = document.getElementById("successMessage")
    successMessage.classList.remove("show")
    successMessage.textContent = ""

    // Validate all fields
    Object.entries(fields).forEach(([key, field]) => {
      const value = field.element.value
      if (!field.validate(value)) {
        isValid = false
        field.errorElement.textContent = field.errorMessage
        field.errorElement.classList.add("show")
        field.element.classList.add("error")
      } else {
        field.errorElement.textContent = ""
        field.errorElement.classList.remove("show")
        field.element.classList.remove("error")
      }
    })

    // If valid, show success message
    if (isValid) {
      successMessage.textContent = "Thank you! Your message has been sent successfully. I'll get back to you soon."
      successMessage.classList.add("show")
      successMessage.setAttribute("aria-hidden", "false")

      // Reset form
      form.reset()

      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.classList.remove("show")
        successMessage.setAttribute("aria-hidden", "true")
      }, 5000)
    }
  })
})
