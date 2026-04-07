const transportSelect = document.getElementById("transport");
const chauffeurSection = document.getElementById("chauffeurSection");
const chauffeurChoix = document.getElementById("chauffeurChoix");
const chauffeurNameSection = document.getElementById("chauffeurNameSection");

transportSelect.addEventListener("change", function () {
    if (this.value === "Voiture") {
        chauffeurSection.classList.remove("hidden");
    } else {
        chauffeurSection.classList.add("hidden");
        chauffeurNameSection.classList.add("hidden");
        chauffeurChoix.value = "";
    }
});

chauffeurChoix.addEventListener("change", function () {
    if (this.value === "Oui") {
        chauffeurNameSection.classList.remove("hidden");
    } else {
        chauffeurNameSection.classList.add("hidden");
    }
});

// TODO: Ajouter le fetch() vers Google Sheet ici