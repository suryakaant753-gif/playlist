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
    } 
    else if (crop === "rice") {
        info.innerText = "Rice is the staple food crop of India, grown in Kharif season.";
    } 
    else if (crop === "sugarcane") {
        info.innerText = "Sugarcane is used for sugar and ethanol production.";
    }
}



