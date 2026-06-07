// Dark Mode

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkModeBtn.textContent = "☀️ Light Mode";
    }else{
        darkModeBtn.textContent = "🌙 Dark Mode";
    }

});

// Gallery

const images = [
    "Playing cricket.jpg",
    "Hosting.jpg",
    "Travelling.jpg"
];

let currentImage = 0;

const galleryImage = document.getElementById("galleryImage");
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", () => {

    currentImage = (currentImage + 1) % images.length;
    galleryImage.src = images[currentImage];

});