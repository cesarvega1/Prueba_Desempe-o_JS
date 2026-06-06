import { BASE_URL, handleResponse } from "./auth.service.js";

export const obtenerSalas = () => fetch(`${BASE_URL}/salas`).then(handleResponse);

export const obtenerSalaPorId = (id) => fetch(`${BASE_URL}/salas/${id}`).then(handleResponse);

export const crearSala = (sala) =>
    fetch(`${BASE_URL}/salas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sala),
    }).then(handleResponse);

export const actualizarSala = (id, sala) =>
    fetch(`${BASE_URL}/salas/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sala),
    }).then(handleResponse);

export const eliminarSala = (id) =>
    fetch(`${BASE_URL}/salas/${id}`, { method: "DELETE" }).then(handleResponse);
