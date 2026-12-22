const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

// Pages can return an empty image with HTTP 200. Keep only usable slides.
const photos = document.getElementById('community-photos')
if (photos) {
    const indicators = photos.querySelector('.carousel-indicators')

    function removePhoto(image) {
        // Bootstrap owns the active slide until its transition finishes.
        if (photos.querySelector('.carousel-item-next, .carousel-item-prev')) {
            photos.addEventListener('slid.bs.carousel', () => removePhoto(image), { once: true })
            return
        }

        image.closest('.carousel-item').remove()
        const slides = [...photos.querySelectorAll('.carousel-item')]
        if (!slides.length) {
            photos.parentElement.style.gridTemplateColumns = '1fr'
            photos.remove()
            return
        }

        const active = photos.querySelector('.carousel-item.active') || slides[0]
        active.classList.add('active')
        indicators.lastElementChild.remove()
        indicators.hidden = slides.length === 1
        slides.forEach((slide, index) => {
            const button = indicators.children[index]
            button.classList.toggle('active', slide === active)
            if (slide === active) button.setAttribute('aria-current', 'true')
            else button.removeAttribute('aria-current')
        })
    }

    photos.querySelectorAll('img').forEach(image => {
        if (image.complete && !image.naturalWidth) removePhoto(image)
        else image.addEventListener('error', () => removePhoto(image), { once: true })
    })
}
