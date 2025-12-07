// WCAG 2.x Compliant Navigation and Accessibility Enhancements

document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation()
  initializeKeyboardNavigation()
  initializeCarousel()
})

/**
 * Initialize main navigation with active state management
 */
function initializeNavigation() {
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll(".content-section")

  // Handle navigation link clicks
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetId = link.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        // Update active state
        navLinks.forEach((l) => l.classList.remove("active"))
        link.classList.add("active")

        // Smooth scroll to section
        targetSection.scrollIntoView({ behavior: "smooth" })

        // Focus on the section for accessibility
        targetSection.setAttribute("tabindex", "-1")
        targetSection.focus()
      }
    })
  })

  // Update active nav on page scroll
  const observerOptions = {
    rootMargin: "-50% 0px -50% 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id")
        const correspondingLink = document.querySelector(`a[href="#${id}"]`)

        navLinks.forEach((l) => l.classList.remove("active"))
        if (correspondingLink) {
          correspondingLink.classList.add("active")
        }
      }
    })
  }, observerOptions)

  sections.forEach((section) => {
    observer.observe(section)
  })
}

/**
 * Initialize keyboard navigation for better accessibility
 */
function initializeKeyboardNavigation() {
  // Add keyboard navigation to interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, [role="link"]')

  interactiveElements.forEach((element) => {
    element.addEventListener("keydown", (e) => {
      // Enhance Tab key navigation
      if (e.key === "Tab") {
        // Natural tab order is maintained by HTML structure
        return
      }

      // Allow Enter key on links styled as buttons
      if (
        e.key === "Enter" &&
        (element.classList.contains("card-link") || element.classList.contains("download-item"))
      ) {
        element.click()
      }
    })
  })
}

/**
 * Initialize carousel auto-cycling with manual controls
 */
function initializeCarousel() {
  const carouselElement = document.getElementById("homeCarousel")
  if (carouselElement) {
    const bootstrap = window.bootstrap // Declare the bootstrap variable
    const carousel = new bootstrap.Carousel(carouselElement, {
      interval: 3000,
      wrap: true,
      pause: "hover",
    })

    // Optional: Add keyboard navigation for carousel
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        carousel.prev()
      } else if (e.key === "ArrowRight") {
        carousel.next()
      }
    })
  }
}

// Announce dynamic content changes to screen readers
function announceToScreenReader(message) {
  const announcement = document.createElement("div")
  announcement.setAttribute("role", "status")
  announcement.setAttribute("aria-live", "polite")
  announcement.setAttribute("aria-atomic", "true")
  announcement.className = "sr-only"
  announcement.textContent = message

  document.body.appendChild(announcement)

  // Remove after announcement
  setTimeout(() => {
    announcement.remove()
  }, 1000)
}
