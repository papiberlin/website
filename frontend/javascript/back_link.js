// The "back to start" link at the top of a blog post points to the start page.
// If the reader came from the start page or one of its pagination pages
// (/, /page2/, /en/, /en/page2/, ...), go back there instead, using the
// browser history so the scroll position is restored as well.
const backLink = document.querySelector("[data-back-to-list]")

if (backLink && document.referrer) {
  const referrer = new URL(document.referrer)
  const isPostList = /^\/(en\/)?(page\d+\/?)?$/.test(referrer.pathname)

  if (referrer.origin === window.location.origin && isPostList) {
    backLink.href = referrer.pathname

    backLink.addEventListener("click", (event) => {
      if (window.history.length > 1) {
        event.preventDefault()
        window.history.back()
      }
    })
  }
}
