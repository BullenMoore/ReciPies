const API_URL = "/api"

export async function getDirectories(path = "") {
    const response = await fetch(
        `${API_URL}/directories?path=${encodeURIComponent(path)}`
    );

    const data = await response.json();

    if (!response.ok) throw data;

    return data;
}

export async function getRecipes(path = "") {
    const response = await fetch(
        `${API_URL}/recipes?path=${encodeURIComponent(path)}`
    );

    const data = await response.json();

    if (!response.ok) throw data;

    return data;
}

export async function getRecipe(path: string) {
    const response = await fetch(
        `${API_URL}/recipe?path=${encodeURIComponent(path)}`
    );

    const data = await response.json();

    if (!response.ok) throw data;

    return data;
}
