#  FloraDesk — Gestion de Pépinière & Météo Agricole

**FloraDesk** est une application web destinée à la gestion d'une pépinière. Elle permet de suivre l'inventaire des plantes (stock, prix, catégorie, arrosage, exposition) et d'afficher la **météo actuelle** d'une ville marocaine accompagnée d'un **conseil d'arrosage** adapté aux conditions.

Le projet est réalisé en **HTML, CSS (Tailwind) et JavaScript** natif (modules ES), 

**Objectifs pédagogiques :** manipulation du DOM, modules JavaScript, `fetch` et `async/await`, API REST, validation par expressions régulières, persistance locale.

## ✨ Fonctionnalités

### Gestion de l'inventaire
- Chargement des plantes depuis `data/plants.json` au premier lancement
- Affichage des plantes sous forme de **cartes** (image, nom, nom scientifique, catégorie, arrosage, quantité, prix)
- **Ajouter** une plante via un formulaire modal
- **Modifier** une plante existante
- **Supprimer** une plante (avec confirmation)
- **Recherche** par nom
- **Filtre** par catégorie
- **Tri** par nom (A→Z / Z→A), prix et stock (croissant / décroissant)
- **Validation du formulaire** avec expressions régulières (nom, nom scientifique, quantité, prix) et messages d'erreur
- **Persistance** des données grâce à `localStorage`

### Tableau de bord
- Nombre de références
- Nombre d'unités en stock
- Valeur totale du stock
- Nombre de références en **stock critique** (quantité ≤ 5)
 
### Météo agricole
- Choix d'une ville dans une liste ou saisie libre d'une ville
- Température, humidité, point de rosée, vent, nuages et probabilité de pluie
- **Conseil d'arrosage** automatique (gel, forte chaleur, vent fort, risque de pluie ou conditions normales)
- Gestion des erreurs : ville introuvable, service indisponible, erreur réseau

## 🛠️ Technologies utilisées
 
| Technologie | Usage |
|---|---|
| **HTML5** | Structure de la page |
| **Tailwind CSS 4** (CDN) | Mise en forme et design responsive |
| **JavaScript (ES6+)** | Logique de l'application, modules ES |
| **Fetch API / async-await** | Appels réseau |
| **localStorage** | Sauvegarde des plantes dans le navigateur |
| **JSON** | Source des données initiales |
| **[Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)** | Convertir un nom de ville en coordonnées |
| **[Open-Meteo Forecast API](https://open-meteo.com/en/docs)** | Obtenir la météo à partir des coordonnées |
| **Git / GitHub** | Gestion de versions (branches `main` et `develop`) |
 
> Les API Open-Meteo sont gratuites et ne nécessitent ni clé ni inscription

## 🚀 Instructions de lancement

Le projet utilise des modules ES et `fetch` sur un fichier local : il **doit être servi par un serveur HTTP** (ouvrir `index.html` en double-clic ne fonctionne pas).

```bash
git clone https://github.com/medlaksai/FloraDesk-Gestion-De-Pepiniere
cd FloraDesk-Gestion-De-Pepiniere-main
```

## 🔗 Liens

- Dépôt GitHub : [Link](https://github.com/medlaksai/FloraDesk-Gestion-De-Pepiniere)
- Démo en ligne : [Link](https://floradesk-five.vercel.app/)

## 👤 Auteur

**medlaksai** — Développeur Front-End (Simplon)