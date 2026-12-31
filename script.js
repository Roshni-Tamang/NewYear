
// Wait until the page has loaded
document.addEventListener("DOMContentLoaded", () => {

    // First page: welcome button
    const surpriseButton = document.querySelector(".surprise-button");

    if (surpriseButton) {
        surpriseButton.addEventListener("click", () => {
            surpriseButton.style.transform = "scale(0.9)";
        });
    }

    // Second page: floating photo interaction
    const photos = document.querySelectorAll(".photo");

    photos.forEach((photo) => {

        photo.addEventListener("mouseenter", () => {
            photo.style.zIndex = "8";
            photo.style.scale = "1.08";
        });

        photo.addEventListener("mouseleave", () => {
            photo.style.zIndex = "1";
            photo.style.scale = "1";
        });

    });

});
