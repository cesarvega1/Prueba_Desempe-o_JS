import { BASE_URL, handleResponse } from "./auth.service.js";

const API = BASE_URL;

// Obtiene todas las películas
export async function obtenerPeliculas() {
    const response = await fetch(`${API}/peliculas`);
    if (!response.ok) throw new Error("Error al obtener las películas");
    return await response.json();
}

// Obtiene una película por ID
export async function obtenerPeliculaPorId(id) {
    const response = await fetch(`${API}/peliculas/${id}`);
    if (!response.ok) throw new Error("Error al obtener la película");
    return await response.json();
}

// Crea una película (solo admin)
export async function crearPelicula(pelicula) {
    const response = await fetch(`${API}/peliculas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pelicula),
    });
    if (!response.ok) throw new Error("Error al crear la película");
    return await response.json();
}

// Actualiza una película (solo admin)
export async function actualizarPelicula(id, pelicula) {
    const response = await fetch(`${API}/peliculas/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pelicula),
    });
    if (!response.ok) throw new Error("Error al actualizar la película");
    return await response.json();
}

// Elimina una película (solo admin)
export async function eliminarPelicula(id) {
    const response = await fetch(`${API}/peliculas/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al eliminar la película");
    }
}
