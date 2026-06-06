import { BASE_URL } from "./auth.service.js";

const API = BASE_URL;

// Obtiene todas las funciones
export async function obtenerFunciones() {
    const response = await fetch(`${API}/funciones`);
    if (!response.ok) throw new Error("Error al obtener las funciones");
    return await response.json();
}

// Obtiene una función por ID
export async function obtenerFuncionPorId(id) {
    const response = await fetch(`${API}/funciones/${id}`);
    if (!response.ok) throw new Error("Error al obtener la función");
    return await response.json();
}

// Crea una función (solo admin)
export async function crearFuncion(funcion) {
    const response = await fetch(`${API}/funciones`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(funcion),
    });
    if (!response.ok) throw new Error("Error al crear la función");
    return await response.json();
}

// Actualiza una función (solo admin)
export async function actualizarFuncion(id, funcion) {
    const response = await fetch(`${API}/funciones/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(funcion),
    });
    if (!response.ok) throw new Error("Error al actualizar la función");
    return await response.json();
}

// Elimina una función (solo admin)
export async function eliminarFuncion(id) {
    const response = await fetch(`${API}/funciones/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al eliminar la función");
    }
}

// Obtiene todas las salas
export async function obtenerSalas() {
    const response = await fetch(`${API}/salas`);
    if (!response.ok) throw new Error("Error al obtener las salas");
    return await response.json();
}
