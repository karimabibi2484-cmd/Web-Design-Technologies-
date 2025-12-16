function handleNewsletterSubmit(event) {
  event.preventDefault()
  const form = event.target
  const email = form.querySelector('input[type="email"]').value

  alert("Thank you for subscribing with: " + email)
  form.reset()
}

function handleContactSubmit(event) {
  event.preventDefault()
  const form = event.target
  const name = form.querySelector('input[type="text"]').value

  alert("Thank you for contacting us, " + name + "! We will get back to you soon.")
  form.reset()
}


window.addEventListener("load", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
})
