/*
Extreme Honeymoons
INFO 2420 - Project 8
External JavaScript
*/

// Change a logo or print-button image.
function swapMe(imageId, filename) {
    const image = document.getElementById(imageId);

    if (image) {
        const folder = image.getAttribute("src")
            .replace(/[^/]+$/, "");

        image.src = folder + filename;
    }
}

// Adventure gallery images and descriptions.
const adventures = [
    {
        image: "Images/Image1Lg.jpg",
        title: "Mountain Biking Adventure",
        alt: "Mountain biking adventure"
    },
    {
        image: "Images/Image2Lg.jpg",
        title: "Scuba Diving Adventure",
        alt: "Scuba diving adventure"
    },
    {
        image: "Images/Image3Lg.jpg",
        title: "Snowboarding Adventure",
        alt: "Snowboarding adventure"
    },
    {
        image: "Images/Image4Lg.jpg",
        title: "Mountain Hiking Adventure",
        alt: "Mountain hiking adventure"
    }
];

// Display the selected adventure.
function swapImage(index) {
    const selected = adventures[index];
    const largeImage = document.getElementById("theImage");
    const caption = document.getElementById("bottomText");

    if (!selected || !largeImage || !caption) {
        return;
    }

    largeImage.src = selected.image;
    largeImage.alt = selected.alt;
    caption.textContent = selected.title;
}

// Preload gallery and rollover images.
function preloadImages() {
    const files = [
        "Images/logo1.jpg",
        "Images/logo2.jpg",
        "Images/print1.jpg",
        "Images/print2.jpg",
        ...adventures.map(item => item.image)
    ];

    files.forEach(function(file) {
        const image = new Image();
        image.src = file;
    });
}

// Highlight the current navigation page.
function highlightNavigation() {
    const currentPage = window.location.pathname
        .split("/").pop();

    document.querySelectorAll("nav a").forEach(function(link) {
        if (link.getAttribute("href") === currentPage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// Prepare the website when the page loads.
window.addEventListener("DOMContentLoaded", function() {
    preloadImages();
    highlightNavigation();
});
