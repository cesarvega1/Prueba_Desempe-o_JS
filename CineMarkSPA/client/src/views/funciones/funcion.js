import { obtenerFunciones, eliminarFuncion, obtenerSalas } from "../../services/funcion.service.js";
import { obtenerPeliculas } from "../../services/pelicula.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";
import { renderThemeToggle, setupThemeToggle } from "../../utils/theme.js";

export function renderFuncion() {
  const usuario = obtenerSesion();
  return `
<header class="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-slate-900 dark:text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <div class="flex items-center gap-4">
      ${renderThemeToggle()}
      <nav class="hidden gap-2 md:flex items-center">
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
        <a class="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-red-600/20" href="/funciones" data-link>Cartelera</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/reservas" data-link>Mis Reservas</a>
        ${usuario?.role.includes("ADMIN") ? `<a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800" href="/admin" data-link>Admin</a>` : ""}
        <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800">Salir</a>
      </nav>
    </div>
  </div>
</header>

<main class="mx-auto max-w-7xl px-6 py-10 bg-white dark:bg-slate-950 min-h-screen transition-colors">
  <section class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between rounded-3xl bg-red-600 px-8 py-10 text-white mb-8 shadow-xl shadow-red-600/10">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-red-200 mb-2">Cartelera</p>
      <h1 class="text-4xl font-black tracking-tight">Funciones disponibles</h1>
      <p class="mt-2 text-red-100">Elige tu película, sala y horario.</p>
    </div>
    ${usuario?.role.includes("ADMIN") ? `
    <a class="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-transform active:scale-95 shadow-lg"
       href="/funcion-form" data-link>+ Nueva Función</a>` : ""}
  </section>

  <div id="lista-funciones" class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
    <p class="text-slate-400 dark:text-slate-500">Cargando funciones...</p>
  </div>
</main>`;
}

export async function setupFuncion() {
  const usuario = obtenerSesion();
  const isAdmin = usuario?.role.includes("ADMIN");

  setupThemeToggle();
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  const lista = document.getElementById("lista-funciones");
  try {
    const [funciones, peliculas, salas] = await Promise.all([
      obtenerFunciones(), obtenerPeliculas(), obtenerSalas()
    ]);
    const peliculaMap = Object.fromEntries(peliculas.map(p => [p.id, p]));
    const salaMap = Object.fromEntries(salas.map(s => [s.id, s]));

    if (funciones.length === 0) {
      lista.innerHTML = `<p class="text-slate-400 dark:text-slate-600 py-20 text-center col-span-full border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">No hay funciones programadas.</p>`;
      return;
    }

    lista.innerHTML = funciones.map(f => {
      const p = peliculaMap[f.peliculaId] || {};
      const s = salaMap[f.salaId] || {};
      const cupos = f.cuposDisponibles !== undefined ? f.cuposDisponibles : (s.capacidad || 0);
      const total = f.capacidadTotal || (s.capacidad || 0);
      const isCancelada = f.estado === "Cancelada";
      const isAgotada = cupos <= 0;

      return `
      <article class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 transition-all hover:border-red-500/30 ${isCancelada ? 'opacity-60 grayscale' : ''}">
        <div class="flex flex-wrap gap-2 justify-between items-start">
          <div class="flex flex-wrap gap-2">
            <span class="rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300 text-[10px] font-bold px-3 py-1 uppercase tracking-wider">${p.genero || "—"}</span>
            <span class="rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold px-3 py-1 uppercase tracking-wider">${s.nombre || "—"}</span>
          </div>
          <span class="rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${isCancelada ? 'bg-red-500 text-white' : 'bg-green-500 dark:bg-green-600 text-white'}">
            ${isCancelada ? 'Cancelada' : 'Activa'}
          </span>
        </div>
        
        <h2 class="text-xl font-bold text-slate-900 dark:text-white leading-tight">${p.titulo || "Película desconocida"}</h2>
        
        <div class="flex flex-col gap-2 mt-1">
          <div class="flex items-center justify-between text-[11px] font-bold">
            <span class="text-slate-500 dark:text-slate-400">Cupos Disponibles:</span>
            <span class="${isAgotada ? 'text-red-500' : 'text-green-600 dark:text-green-400'}">${cupos} / ${total}</span>
          </div>
          <div class="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div class="bg-red-600 dark:bg-red-500 h-full transition-all duration-500" style="width: ${((total - cupos) / total * 100) || 0}%"></div>
          </div>
        </div>

        <div class="flex flex-wrap gap-4 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
          <span class="flex items-center gap-1">📅 ${f.fecha}</span>
          <span class="flex items-center gap-1">🕐 ${f.hora}</span>
        </div>

        <div class="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
          <p class="text-2xl font-black text-amber-600 dark:text-amber-400">$${f.precio.toLocaleString()}</p>
          <div class="flex gap-2">
            ${isCancelada || isAgotada
          ? `<button disabled class="rounded-xl bg-slate-200 dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-500 cursor-not-allowed">
                  ${isCancelada ? 'No Disp.' : 'Agotada'}
                 </button>`
          : `<a class="rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-500 shadow-lg shadow-red-600/20 transition-transform active:scale-95"
                   href="/reserva-form?funcionId=${f.id}" data-link>Reservar</a>`
        }
            ${isAdmin ? `
            <a class="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
               href="/funcion-form?id=${f.id}" data-link>Editar</a>
            <button class="rounded-xl border border-red-100 dark:border-red-900/30 px-3 py-2 text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                data-delete-funcion="${f.id}">Eliminar</button>` : ""}
          </div>
        </div>
      </article>`;
    }).join("");

    // Eventos para eliminar funciones (solo admin)
    if (isAdmin) {
      lista.querySelectorAll("[data-delete-funcion]").forEach(btn => {
        btn.addEventListener("click", async (e) => {
          e.preventDefault();
          const id = btn.getAttribute("data-delete-funcion");
          if (confirm("¿Estás seguro de eliminar esta función de la cartelera? Se perderán los datos de cupos.")) {
            try {
              await eliminarFuncion(id);
              await setupFuncion();
            } catch (err) {
              alert("Error al eliminar: " + err.message);
            }
          }
        });
      });
    }

  } catch {
    lista.innerHTML = `<p class="text-red-400 font-bold p-8 text-center col-span-full">Error al cargar las funciones.</p>`;
  }
}
