import { obtenerReservasPorUsuario, actualizarReserva, eliminarReserva, obtenerReservaPorId } from "../../services/reserva.service.js";
import { obtenerFuncionPorId, actualizarFuncion } from "../../services/funcion.service.js";
import { obtenerPeliculaPorId } from "../../services/pelicula.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";
import { renderThemeToggle, setupThemeToggle } from "../../utils/theme.js";

export function renderReserva() {
  const usuario = obtenerSesion();
  return `
<header class="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-slate-900 dark:text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <div class="flex items-center gap-4">
      ${renderThemeToggle()}
      <nav class="hidden gap-2 md:flex items-center">
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
        <a class="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-red-600/20" href="/reservas" data-link>Mis Reservas</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/profile" data-link>Perfil</a>
        ${usuario?.role.includes("ADMIN") ? `<a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800" href="/admin" data-link>Admin</a>` : ""}
        <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800">Salir</a>
      </nav>
    </div>
  </div>
</header>

<main class="mx-auto max-w-4xl px-6 py-10 bg-white dark:bg-slate-950 min-h-screen transition-colors">
  <section class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between rounded-3xl bg-red-600 px-8 py-10 text-white mb-8 shadow-xl shadow-red-600/10">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-red-100 mb-2">Mi cuenta</p>
      <h1 class="text-4xl font-black tracking-tight">Mis Reservas</h1>
      <p class="mt-2 text-red-500 bg-white/20 w-fit px-3 py-1 rounded-full text-sm font-bold">Gestiona tus entradas y reservas activas.</p>
    </div>
    <a class="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-transform active:scale-95 shadow-lg"
       href="/funciones" data-link>Ver Cartelera</a>
  </section>

  <div id="lista-reservas" class="grid gap-6">
    <p class="text-slate-400 dark:text-slate-600 text-sm animate-pulse">Cargando reservas...</p>
  </div>
</main>`;
}

export async function setupReserva() {
  const usuario = obtenerSesion();
  setupThemeToggle();
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });
  await cargarReservas(usuario);
}

async function cargarReservas(usuario) {
  const lista = document.getElementById("lista-reservas");
  try {
    const reservas = await obtenerReservasPorUsuario(usuario.id);
    if (reservas.length === 0) {
      lista.innerHTML = `
        <div class="text-center py-24 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
          <p class="text-6xl mb-6">🎟️</p>
          <p class="text-slate-500 dark:text-slate-400 text-lg mb-8 font-medium">No tienes reservas aún</p>
          <a class="rounded-2xl bg-red-600 px-8 py-4 text-sm font-black text-white shadow-xl shadow-red-600/20 hover:bg-red-500 transition-all hover:scale-105 active:scale-95"
             href="/funciones" data-link>Ver funciones disponibles</a>
        </div>`;
      return;
    }

    const enriquecidas = await Promise.all(reservas.map(async r => {
      try {
        const funcion = await obtenerFuncionPorId(r.funcionId);
        const pelicula = await obtenerPeliculaPorId(funcion.peliculaId);
        return { ...r, funcion, pelicula };
      } catch {
        return { ...r, funcion: null, pelicula: null };
      }
    }));

    const ahora = new Date();

    lista.innerHTML = enriquecidas.map(r => {
      const isConfirmada = r.estado === "Confirmada";
      const isCancelada = r.estado === "Cancelada";

      let puedeModificar = false;
      if (r.funcion && isConfirmada) {
        const fechaFuncion = new Date(`${r.funcion.fecha}T${r.funcion.hora}:00`);
        puedeModificar = ahora < fechaFuncion;
      }

      return `
      <article class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between shadow-sm hover:border-red-500/30 transition-all ${isCancelada ? "opacity-50 grayscale" : ""}">
        <div class="flex-1 flex gap-5 items-center">
          <div class="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-3xl shadow-inner border border-slate-100 dark:border-slate-700">🎞️</div>
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1.5">
               <span class="text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${isConfirmada ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-900/50" : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50"}">${r.estado}</span>
               ${!puedeModificar && isConfirmada ? '<span class="text-[9px] bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full font-black uppercase tracking-widest">FINALIZADA</span>' : ''}
            </div>
            <h2 class="text-xl font-bold text-slate-900 dark:text-white leading-tight">${r.pelicula?.titulo || "Película no disponible"}</h2>
            <div class="flex flex-wrap gap-4 mt-2 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">
              <span class="flex items-center gap-1.5">📅 ${r.funcion?.fecha || "—"} @ ${r.funcion?.hora || "—"}</span>
              <span class="flex items-center gap-1.5">💺 ${r.asientos} Asiento${r.asientos > 1 ? "s" : ""}</span>
              <span class="flex items-center gap-1.5 text-amber-600 dark:text-amber-500">💰 $${r.total?.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div class="flex gap-2 shrink-0 md:pl-6 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 pt-5 md:pt-0">
          ${puedeModificar ? `
          <a class="flex-1 md:flex-none rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-[11px] font-black text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase tracking-widest text-center"
            href="/reserva-form?id=${r.id}" data-link>Modificar</a>
          <button class="flex-1 md:flex-none rounded-xl border border-red-100 dark:border-red-900/30 px-4 py-2.5 text-[11px] font-black text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors uppercase tracking-widest whitespace-nowrap"
            data-cancelar="${r.id}">Cancelar</button>
          ` : ""}
          <button class="flex-1 md:flex-none rounded-xl bg-slate-200 dark:bg-slate-800 px-4 py-2.5 text-[11px] font-black text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-all uppercase tracking-widest"
            data-eliminar="${r.id}">Borrar</button>
        </div>
      </article>
    `;
    }).join("");

    lista.querySelectorAll("[data-cancelar]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-cancelar");
        const reserva = enriquecidas.find(r => String(r.id) === String(id));
        if (confirm("¿Seguro que quieres cancelar esta reserva? Se liberarán tus asientos.")) {
          try {
            await actualizarReserva(id, { ...reserva, estado: "Cancelada" });
            if (reserva.funcion) {
              await actualizarFuncion(reserva.funcionId, {
                ...reserva.funcion,
                cuposDisponibles: (reserva.funcion.cuposDisponibles || 0) + reserva.asientos
              });
            }
            cargarReservas(usuario);
          } catch (e) { alert("Error al cancelar."); }
        }
      });
    });

    lista.querySelectorAll("[data-eliminar]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-eliminar");
        if (confirm("¿Eliminar definitivamente de tu historial?")) {
          await eliminarReserva(id);
          cargarReservas(usuario);
        }
      });
    });
  } catch (e) {
    lista.innerHTML = `<p class="text-red-400 font-bold p-8 text-center bg-red-50 dark:bg-red-900/10 rounded-3xl">Error al cargar las reservas.</p>`;
  }
}
