
/* ARTBOOK PAGE TURNING */

const spreads = document.querySelectorAll(".book-spread");

const nextButton = document.getElementById("next-page");
const prevButton = document.getElementById("prev-page");
const spreadCount = document.getElementById("spread-count");

let currentSpread = 0;

function updateBook(direction) {

    spreads[currentSpread].classList.remove("active");

    if (direction === "next") {
        currentSpread++;
    } else {
        currentSpread--;
    }

    // Restart the page animation
    void spreads[currentSpread].offsetWidth;

    spreads[currentSpread].classList.add("active");

    // Update navigation buttons
    prevButton.disabled = currentSpread === 0;
    nextButton.disabled = currentSpread === spreads.length - 1;

    spreadCount.textContent =
        `Spread ${currentSpread + 1} of ${spreads.length}`;
}

if (spreads.length > 0 && nextButton && prevButton && spreadCount) {

    prevButton.disabled = true;
    nextButton.disabled = spreads.length === 1;

    nextButton.addEventListener("click", () => {
        if (currentSpread < spreads.length - 1) {
            updateBook("next");
        }
    });

    prevButton.addEventListener("click", () => {
        if (currentSpread > 0) {
            updateBook("prev");
        }
    });
}


/* FULL SCREEN ARTWORK VIEWER */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeButton = document.getElementById("close-lightbox");

const artworkImages = document.querySelectorAll(".art-entry img");

if (lightbox && lightboxImage && closeButton) {

    artworkImages.forEach(image => {

        image.addEventListener("click", () => {

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("open");
            document.body.style.overflow = "hidden";

        });

    });

    function closeLightbox() {

        lightbox.classList.remove("open");

        document.body.style.overflow = "";

        lightboxImage.src = "";

    }

    closeButton.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            lightbox.classList.contains("open")) {
            closeLightbox();
        }

    });

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });
}
