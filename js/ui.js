const cardsArea = document.getElementById("cards-holder")



export function renderPlants(plants){
    cardsArea.innerHTML = ""
    cardsArea.innerHTML = plants.map((plant) =>  `
        <div class="card flex flex-col w-full border border-stone-400 p-2 bg-white rounded-lg gap-2 shadow-lg">
        <img class="plant-img w-full h-40 object-cover rounded-md" src="${plant.image}" alt="">
                <h4 class="plant-name font-bold">${plant.name}</h4>
            <div class="flex flex-col">
                <span class="plant-categorie text-red-500">SN : ${plant.scientificName} </span>
                <span class="plant-categorie ">Categorie : ${plant.category}</span>
                <span class="plant-water">Arrosage :   ${plant.watering} </span>
            </div>
            <p class="${plant.quantity <= 5 ? ' text-red-700' : 'text-green-400'}   text-sm font-bold">${plant.quantity <= 5 ? 'Stock Critique' : 'En stock'}</p>
            <div class="flex flex-row justify-between text-center">
                <span class="plant-qte font-bold">Qte: ${plant.quantity} </span>
                <span class="plant-price font-bold text-red-600">Prix: ${plant.price} DH</span>
            </div>
            <div> 
            <button data-action="edit" data-id="${plant.id}" class="bg-red-500 p-1 text-white cursor-pointer rounded-lg">Modifier</button>
            <button data-action="delete" data-id="${plant.id}" class="bg-red-500 p-1 text-white cursor-pointer rounded-lg">Supprimer</button>
            </div>
        </div>
        `
    ).join("")
}


export function getTotalCategories(plants){
    let totalQte = 0 
    let totalValue = 0
    let restock = 0

    plants.forEach(element => {
        totalQte += element.quantity
        totalValue += element.price * element.quantity
        if (element.quantity <= 5) {
            restock++
        }
    });
 document.getElementById("total-cat").textContent = plants.length
 document.getElementById("total-qte").textContent = totalQte
 document.getElementById("total-price").textContent = `${totalValue} DH`;
 document.getElementById("critical-stock").textContent =  restock + " Ref"
}

export function selectCategorie(plants){
        const selectCat = document.getElementById("p-categories")
        selectCat.addEventListener("change" , (e) => {
            const result = plants.filter(p => {
                return e.target.value === "Tout" || p.category === e.target.value
            })
            getTotalCategories(result)
            renderPlants(result)
            
        })  
}

export function inpSearch(plants){
    const searchInput = document.getElementById("filterInput")
        searchInput.addEventListener("input" , () => {
            const text = searchInput.value.toLowerCase().trim()
            const result = plants.filter(p => p.name.toLowerCase().includes(text)
            || p.scientificName.toLowerCase().includes(text)
        )
            renderPlants(result)
             getTotalCategories(result)
            
        })
}

export function sortBy(plants){
    const sorted = document.getElementById("p-trier")
     sorted.addEventListener("change", (e) => {
        const result = [...plants]   
        
        if (e.target.value === "az") {
            result.sort((a, b) => a.name.localeCompare(b.name))
        } else if (e.target.value === "za") {
            result.sort((a, b) => b.name.localeCompare(a.name))
        } else if (e.target.value === "p-croi") {
            result.sort((a, b) => a.price - b.price)
        } else if (e.target.value === "p-decroi") {
            result.sort((a, b) => b.price - a.price)
        } else if (e.target.value === "s-croi") {
            result.sort((a, b) => a.quantity - b.quantity)
        } else if (e.target.value === "s-decroi") {
            result.sort((a, b) => b.quantity - a.quantity)
        }

        renderPlants(result)
    })
}