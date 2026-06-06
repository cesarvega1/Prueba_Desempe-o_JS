import { obtenerSalas, eliminarSala } from "../../services/sala.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

function navBar(usuario) {
    return `
<header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <nav class="hidden gap-2 md:flex items-center">
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
      <a class="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black" href="/salas" data-link>Salas</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-slate-800" href="/admin" data-link>Admin</a>
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>`;
}

export function renderSala() {
    return `
${navBar(obtenerSesion())}
<main class="mx-auto max-w-4xl px-6 py-10 bg-slate-950 min-h-screen">
  <section class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between rounded-2xl bg-amber-500 px-8 py-10 text-black mb-8">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-amber-800 mb-2">Administración</p>
      <h1 class="text-4xl font-black tracking-tight">Gestión de Salas</h1>
      <p class="mt-2 text-amber-800">Configura los espacios físicos del cine.</p>
    </div>
    <a class="inline-flex items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
       href="/sala-form" data-link>+ Nueva Sala</a>
  </section>

  <div id="lista-salas" class="grid gap-4">
    <p class="text-slate-400">Cargando salas...</p>
  </div>
</main>`;
}

export async function setupSala() {
    document.getElementById("logout-btn")?.addEventListener("click", () => {
        cerrarSesion(); navigate("/login");
    });

    const lista = document.getElementById("lista-salas");
    try {
        const salas = await obtenerSalas();
        if (salas.length === 0) {
            lista.innerHTML = `<p class="text-slate-400 text-center py-10 border border-dashed border-slate-800 rounded-2xl">No hay salas registradas.</p>`;
            return;
        }

        lista.innerHTML = salas.map(s => `
      <div class="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div>
          <h2 class="text-lg font-bold text-white">${s.nombre}</h2>
          <p class="text-sm text-slate-400">Capacidad: <span class="bg-slate-800 px-2 py-0.5 rounded text-amber-400 font-bold">${s.capacidad} asientos</span></p>
        </div>
        <div class="flex gap-2">
          <a class="rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
             href="/sala-form?id=${s.id}" data-link>Editar</a>
          <button class="rounded-lg border border-red-900 px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-900/30 transition-colors"
             data-delete-sala="${s.id}">Eliminar</button>
        </div>
      </div>
    `).join("");

        lista.querySelectorAll("[data-delete-sala]").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.getAttribute("data-delete-sala");
                if (confirm("¿Estás seguro de eliminar esta sala? Esto podría afectar funciones programadas.")) {
                    await eliminarSala(id);
                    setupSala();
                }
            });
        });
    } catch {
        lista.innerHTML = `<p class="text-red-400 text-sm">Error al cargar las salas.</p>`;
    }
}
