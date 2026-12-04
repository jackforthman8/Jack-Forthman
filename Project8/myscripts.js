/*
Extreme Honeymoons
INFO 2420 - Project 8
External JavaScript
*/

function swapMe(imageId, filename) {
    const image = document.getElementById(imageId);

    if (image) {
        image.src = "Images/" + filename;
    }
}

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

function preloadImages() {
    const files = [
        "Images/logo1.svg",
        "Images/logo2.svg",
        "Images/print1.jpg",
        "Images/print2.jpg",
        ...adventures.map(item => item.image)
    ];

    files.forEach(function(file) {
        const image = new Image();
        image.src = file;
    });
}

function highlightNavigation() {
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(function(link) {
        if (link.getAttribute("href") === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });
}

window.addEventListener("DOMContentLoaded", function() {
    preloadImages();
    highlightNavigation();
});
