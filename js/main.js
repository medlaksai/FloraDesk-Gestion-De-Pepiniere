
import { renderPlants } from "./ui.js";
import { getData } from "./api.js";

let plants = [];

const loadPlants = async () => {
    const message = document.querySelector("#error-msg");

    if (!message) {
        console.error("L'élément #error-msg est introuvable");
        return;
    }

    message.textContent = "Chargement...";

    try {
        plants = await getData();

        renderPlants(plants);

        message.textContent = "";

    } catch (error) {
        console.error("Erreur lors du chargement :", error);

        message.textContent = "Impossible de charger les plantes.";
    }
};

loadPlants();
