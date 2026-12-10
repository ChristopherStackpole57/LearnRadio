function navigateCarousel(direction) {
    // Get all slides from track
    const track = document.getElementById("carousel-track");
    const slides = [...track.querySelectorAll("carousel-slide")];

    const center = track.scrollLeft + track.clientWidth / 2;

    let currentIndex = 0;
    let closestDistance = Infinity;

    // Find current slide
    slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const distance = Math.abs(center - slideCenter);

        if (distance < closestDistance) {
            closestDistance = distance;
            currentIndex = index;
        }
    });

    // Get next index
    const nextIndex = Math.max(0, Math.min(
        slides.length - 1, currentIndex + direction
    ));

    // Scroll to next slide
    slides[nextIndex].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
    });

    currentIndex = nextIndex;

    // Hide Side Buttons
    const leftButton = document.querySelector("#left-carousel-button-img");
    const rightButton = document.querySelector("#right-carousel-button-img");
    if (currentIndex == 0) leftButton.style.visibility = "hidden";
    else if (currentIndex == slides.length - 1) rightButton.style.visibility = "hidden";
    else {
        leftButton.style.visibility = "visible";
        rightButton.style.visibility = "visible";
    }
}

navigateCarousel(0);