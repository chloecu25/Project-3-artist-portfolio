
/* PHOTOGRAPHY FULLSCREEN VIEWER */

const photoImages = document.querySelectorAll(".film-frame img");

const photoLightbox = document.getElementById("photo-lightbox");
const expandedPhoto = document.getElementById("expanded-photo");
const photoClose = document.getElementById("photo-close");

photoImages.forEach(photo => {

    photo.addEventListener("click", () => {

        expandedPhoto.src = photo.src;
        expandedPhoto.alt = photo.alt;

        photoLightbox.classList.add("open");

        document.body.style.overflow = "hidden";

    });

});


/* CLOSE VIEWER */

function closePhotoViewer() {

    photoLightbox.classList.remove("open");

    expandedPhoto.src = "";

    document.body.style.overflow = "";

}

photoClose.addEventListener("click", closePhotoViewer);


/* CLOSE WITH ESCAPE */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        photoLightbox.classList.contains("open")
    ) {
        closePhotoViewer();
    }

});


/* CLOSE WHEN CLICKING BACKGROUND */

photoLightbox.addEventListener("click", event => {

    if (event.target === photoLightbox) {
        closePhotoViewer();
    }

});
