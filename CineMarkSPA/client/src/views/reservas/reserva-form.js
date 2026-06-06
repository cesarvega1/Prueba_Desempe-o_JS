import { crearReserva, obtenerReservaPorId, actualizarReserva } from "../../services/reserva.service.js";
import { obtenerFuncionPorId, obtenerSalas, actualizarFuncion } from "../../services/funcion.service.js";
import { obtenerPeliculaPorId } from "../../services/pelicula.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

export function renderReservaForm() {
  return `
<header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <nav class="hidden gap-2 md:flex items-center">
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/reservas" data-link>Mis Reservas</a>
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>

<main class="mx-auto max-w-2xl px-6 py-10 bg-slate-950 min-h-screen">
  <div class="rounded-2xl bg-slate-900 border border-slate-800 p-8">
    <p class="text-xs font-bold uppercase tracking-widest text-red-400 mb-2" id="pre-title">Nueva Reserva</p>
    <h1 class="text-3xl font-black text-white mb-6" id="form-header">Confirmar Entradas</h1>

    <div id="funcion-info" class="rounded-xl bg-slate-800 p-5 mb-6">
      <p class="text-slate-400 text-sm">Cargando datos de la función...</p>
    </div>

    <form id="reserva-form" class="hidden grid gap-5">
      <input type="hidden" id="funcion-id-hidden" />
      <input type="hidden" id="reserva-id-hidden" />

      <div>
        <div class="flex items-center justify-between mb-2">
          <label class="block text-sm font-medium text-slate-400" for="asientos">Cantidad de asientos</label>
          <span class="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700" id="cupos-limit"></span>
        </div>
        <input id="asientos" type="number" min="1" max="10" value="1"
          class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" />
        <p class="text-xs text-slate-500 mt-1">Máximo 10 por reserva y sujeto a disponibilidad.</p>
      </div>

      <div class="rounded-xl bg-slate-800 border border-amber-900/40 p-5 grid grid-cols-2 gap-2 items-center">
        <p class="text-sm text-slate-400">Precio por asiento:</p>
        <p class="text-right font-bold text-white" id="precio-display">$0</p>
        <div class="col-span-2 border-t border-slate-700 my-1"></div>
        <p class="text-sm text-slate-400">Total:</p>
        <p class="text-right text-2xl font-black text-amber-400" id="total-display">$0</p>
      </div>

      <div id="form-error" class="hidden rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>

      <div class="flex gap-3 pt-2">
        <button type="submit" id="btn-confirmar" class="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-500">Confirmar Reserva 🎟️</button>
        <a class="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/reservas" id="cancel-link" data-link>Cancelar</a>
      </div>
    </form>
  </div>
</main>`;
}

export async function setupReservaForm() {
  const usuario = obtenerSesion();
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  const params = new URLSearchParams(window.location.search);
  const funcionIdQuery = params.get("funcionId");
  const reservaIdQuery = params.get("id"); // Para edición

  const infoEl = document.getElementById("funcion-info");
  const formEl = document.getElementById("reserva-form");
  const btn = document.getElementById("btn-confirmar");

  let reservaBase = null;
  let funcionId = funcionIdQuery;

  try {
    // Si es edición, cargamos la reserva primero para sacar el funcionId
    if (reservaIdQuery) {
      reservaBase = await obtenerReservaPorId(reservaIdQuery);
      funcionId = reservaBase.funcionId;
      document.getElementById("reserva-id-hidden").value = reservaBase.id;
      document.getElementById("pre-title").textContent = "Modificar Reserva";
      document.getElementById("form-header").textContent = "Actualizar tus entradas";
      btn.textContent = "Actualizar Reserva 🎟️";
    }

    const [funcion, salas] = await Promise.all([obtenerFuncionPorId(funcionId), obtenerSalas()]);
    const pelicula = await obtenerPeliculaPorId(funcion.peliculaId);
    const sala = salas.find(s => s.id === funcion.salaId) || {};

    // Si estamos editando, los asientos ya reservados por ESTA reserva son parte del cupo disponible para ella misma
    const cuposBase = funcion.cuposDisponibles !== undefined ? funcion.cuposDisponibles : (sala.capacidad || 0);
    const cuposReales = reservaBase ? cuposBase + reservaBase.asientos : cuposBase;

    if (funcion.estado === "Cancelada" && !reservaBase) {
      infoEl.innerHTML = `<div class="text-center p-4"><p class="text-red-400 font-bold text-lg">⚠️ Esta función ha sido cancelada.</p><a href="/funciones" class="text-slate-400 underline text-sm" data-link>Volver a la cartelera</a></div>`;
      return;
    }

    if (cuposReales <= 0) {
      infoEl.innerHTML = `<div class="text-center p-4"><p class="text-amber-400 font-bold text-lg">⚠️ Lo sentimos, esta función está agotada.</p><a href="/funciones" class="text-slate-400 underline text-sm" data-link>Volver a la cartelera</a></div>`;
      return;
    }

    document.getElementById("funcion-id-hidden").value = funcion.id;
    document.getElementById("precio-display").textContent = `$${funcion.precio.toLocaleString()}`;
    document.getElementById("asientos").max = Math.min(10, cuposReales);
    document.getElementById("cupos-limit").textContent = `${cuposReales} disponibles`;

    if (reservaBase) {
      document.getElementById("asientos").value = reservaBase.asientos;
      document.getElementById("total-display").textContent = `$${(funcion.precio * reservaBase.asientos).toLocaleString()}`;
    } else {
      document.getElementById("total-display").textContent = `$${funcion.precio.toLocaleString()}`;
    }

    infoEl.innerHTML = `
      <h2 class="text-white font-bold text-lg mb-2">${pelicula.titulo}</h2>
      <div class="flex flex-wrap gap-3 text-sm text-slate-400">
        <span>🏛️ ${sala.nombre || "—"}</span>
        <span>📅 ${funcion.fecha} — ${funcion.hora}</span>
        <span>⏱️ ${pelicula.duracion} min</span>
      </div>
      <div class="mt-4 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        <span class="text-xs text-green-400 font-semibold">${cuposReales} asientos disponibles para ti</span>
      </div>`;

    formEl.classList.remove("hidden");

    document.getElementById("asientos").addEventListener("input", (e) => {
      const cant = parseInt(e.target.value) || 1;
      document.getElementById("total-display").textContent = `$${(funcion.precio * cant).toLocaleString()}`;
    });

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errorBox = document.getElementById("form-error");
      const asientosNuevos = parseInt(document.getElementById("asientos").value);

      if (!asientosNuevos || asientosNuevos < 1 || asientosNuevos > Math.min(10, cuposReales)) {
        errorBox.textContent = `La cantidad debe ser entre 1 y ${Math.min(10, cuposReales)}.`;
        errorBox.classList.remove("hidden");
        return;
      }

      try {
        btn.disabled = true;
        btn.textContent = "Procesando...";

        if (reservaBase) {
          // MODO EDICIÓN
          // 1. Actualizar reserva
          await actualizarReserva(reservaBase.id, {
            ...reservaBase,
            asientos: asientosNuevos,
            total: funcion.precio * asientosNuevos
          });
          // 2. Ajustar cupos (devolver viejos, restar nuevos)
          const diferencia = reservaBase.asientos - asientosNuevos;
          await actualizarFuncion(funcion.id, {
            ...funcion,
            cuposDisponibles: cuposBase + diferencia
          });
        } else {
          // MODO NUEVO
          await crearReserva({
            userId: usuario.id,
            funcionId: funcion.id,
            asientos: asientosNuevos,
            total: funcion.precio * asientosNuevos,
            estado: "Confirmada",
            fecha: new Date().toISOString().split("T")[0],
          });
          await actualizarFuncion(funcion.id, {
            ...funcion,
            cuposDisponibles: cuposBase - asientosNuevos
          });
        }

        navigate("/reservas");
      } catch {
        btn.disabled = false;
        btn.textContent = reservaBase ? "Actualizar Reserva 🎟️" : "Confirmar Reserva 🎟️";
        errorBox.textContent = "Error al procesar. Intenta de nuevo.";
        errorBox.classList.remove("hidden");
      }
    });
  } catch {
    infoEl.innerHTML = `<p class="text-red-400">Error en el servidor.</p>`;
  }
}
