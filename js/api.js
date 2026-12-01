export const getData = async () => {
    const response = await fetch("./data/plants.json");

    if (!response.ok) {
        throw new Error(`Error ${response.status}`);
    }

    const data = await response.json();
    return data.plants;
};