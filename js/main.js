
import { renderPlants, getTotalCategories , selectCategorie, inpSearch , sortBy } from "./ui.js";
import { getData } from "./api.js";
import "./weather.js"

let plants = []
const showPlants = () => {
    try {
        const data = JSON.parse(localStorage.getItem("plants"))
        return Array.isArray(data) ? data : []
    } catch {
        return []
    }
}
const loadPlants = async () => {
    const message = document.querySelector("#error-msg");

    try {
        message.textContent = "Chargement...";

        plants = showPlants();

        if (plants.length === 0){
            plants = await getData()
            localStorage.setItem("plants" , JSON.stringify(plants))
        }
        renderPlants(plants)
        getTotalCategories(plants)
        selectCategorie(plants)
        inpSearch(plants)
        sortBy(plants)
     } catch (error){
            console.error(error)
            message.textContent = " Impossible de charger kes plantes"
        }
        message.textContent = ""
};

loadPlants();
