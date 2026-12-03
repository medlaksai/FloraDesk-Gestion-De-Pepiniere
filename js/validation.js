
export const REGEX = {
    name : /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,49}$/,
    scientificName: /^[A-Za-z][A-Za-z .×'-]{1,79}$/,
    quantity: /^\d{1,6}$/,
    price: /^\d{1,6}([.,]\d{1,2})?$/,
}

export function validePlant(data){
    const formErrors = document.getElementById("form-errors")

    if(!REGEX.name.test(data.name)) {
        formErrors.textContent = "Nom invalide (lettres uniquement, 2 à 50 caractères)."
        return false
    }
    if(!REGEX.scientificName.test(data.scientificName)) {
        formErrors.textContent = "Nom scientifique invalide (ex : Mentha spicata)."
        return false
    }
    if(!REGEX.quantity.test(String(data.quantity))) {
        formErrors.textContent = "La quantité doit être un entier (6 chiffres maximum)."
        return false
    }
    if(!REGEX.price.test(String(data.price)) || data.price <= 0) {
        formErrors.textContent = "Le prix doit être un nombre supérieur à 0."
        return false
    }
    if(!data.category){
        formErrors.textContent = "Choisissez une catégorie."
        return false
    }
    if(!data.exposition){
        formErrors.textContent = "Choisissez une exposition."
        return false
    }
    if(!data.watering){
        formErrors.textContent = "Choisissez un arrosage."
        return false
    }
    formErrors.textContent = ""
    return true
}