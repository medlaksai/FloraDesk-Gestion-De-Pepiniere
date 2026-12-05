import { getTotalCategories, renderPlants } from "./ui.js"
import { validePlant } from "./validation.js"

const showModal = document.getElementById("addBtn")
const closeModal = document.getElementById("close-modal")
const SaveModal = document.getElementById("btnSave")
const plantModal = document.getElementById("plant-modal")
const cardsHolder = document.getElementById("cards-holder")
const plantForm = document.getElementById("plant-form")

const plantName = document.getElementById("f-name")
const plantNameScience = document.getElementById("f-nameScience")
const plantCategory = document.getElementById("f-category")
const plantExposition = document.getElementById("f-exposition")
const plantArrosage = document.getElementById("f-arrosage")
const plantQuantity = document.getElementById("f-qte")
const plantPrice = document.getElementById("f-price")
const plantImage = document.getElementById("f-img")

let editingId = null

const getPlants = () => JSON.parse(localStorage.getItem("plants")) || []
const savePLants = (plants) => {localStorage.setItem("plants" , JSON.stringify(plants))
     renderPlants(plants)
     getTotalCategories(plants)
}

showModal.addEventListener("click" , ()=> {
    plantModal.classList.remove("hidden")
    SaveModal.textContent = "Enregistrer"
})
closeModal.addEventListener("click" , (e) => {
    e.preventDefault()
    plantModal.classList.add("hidden")
    plantForm.reset()
    editingId = null
})


plantForm.addEventListener("submit" , (e)=> {
e.preventDefault()

const newPlant =  {
    id : `plt-${Date.now()}` ,
    name : plantName.value.trim() , 
    scientificName : plantNameScience.value.trim() ,
    category : plantCategory.value , 
    exposition : plantExposition.value ,
    watering : plantArrosage.value , 
    quantity : Number(plantQuantity.value) , 
    price : Number(plantPrice.value) , 
    image : "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80" 
}
if(!validePlant(newPlant)) return
let plants = getPlants()
if (editingId !== null){
    plants = plants.map(plant => String(plant.id) === String(editingId) ? newPlant : plant)
} else {

    plants.push(newPlant)
}
    savePLants(plants)

plantModal.classList.add("hidden")
editingId = null
plantForm.reset()
})

cardsHolder.addEventListener("click" ,  (e) => {

    const button = e.target.closest("button[data-action]")

    if (!button) return
    const id = button.dataset.id

    if(button.dataset.action === "edit"){
        const plant = getPlants().find(plant => plant.id === id)
        if(!plant) return ;
        editingId = (plant.id)
        plantName.value = plant.name
        plantNameScience.value = plant.scientificName;
        plantCategory.value = plant.category;
        plantExposition.value = plant.exposition;
        plantArrosage.value = plant.watering;
        plantQuantity.value = plant.quantity;
        plantPrice.value = plant.price;
        plantImage.value = plant.image;
        plantModal.classList.remove("hidden")
        SaveModal.textContent = "Mettre a jour"
    }
    
    if (button.dataset.action === "delete") {
        if(!confirm("Voulez-vous supprimer ce produit ?")) return;
        savePLants(getPlants().filter(plant => String(plant.id) !== id))
    }
})
