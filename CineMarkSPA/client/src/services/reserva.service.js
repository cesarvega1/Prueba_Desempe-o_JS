const API = "http://localhost:3000";

// Obtiene todas las reservas de un usuario
export async function obtenerReservasPorUsuario(userId) {
    const response = await fetch(`${API}/reservas?userId=${userId}`);
    if (!response.ok) throw new Error("Error al obtener las reservas");
    return await response.json();
}

// Obtiene una reserva por ID
export async function obtenerReservaPorId(id) {
    const response = await fetch(`${API}/reservas/${id}`);
    if (!response.ok) throw new Error("Error al obtener la reserva");
    return await response.json();
}

// Crea una reserva nueva
export async function crearReserva(reserva) {
    const response = await fetch(`${API}/reservas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reserva),
    });
    if (!response.ok) throw new Error("Error al crear la reserva");
    return await response.json();
}

// Actualiza el estado de una reserva (ej. cancelar)
export async function actualizarReserva(id, reserva) {
    const response = await fetch(`${API}/reservas/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reserva),
    });
    if (!response.ok) throw new Error("Error al actualizar la reserva");
    return await response.json();
}

// Elimina una reserva
export async function eliminarReserva(id) {
    const response = await fetch(`${API}/reservas/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) throw new Error("Error al eliminar la reserva");
}
