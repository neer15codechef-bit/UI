// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// Crop information
function showCrop(crop) {
    const info = document.getElementById("cropInfo");
    if (crop === "wheat") {
        info.innerText = "Wheat is a major Rabi crop grown in winter season.";
    } else if (crop === "rice") {
        info.innerText = "Rice is the staple food crop of India, grown in Kharif season.";
    } else if (crop === "sugarcane") {
        info.innerText = "Sugarcane is used for sugar and ethanol production.";
    }
}

// Reveal sections on scroll
function revealSections() {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;

    reveals.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const revealPoint = 150;
        if(sectionTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

