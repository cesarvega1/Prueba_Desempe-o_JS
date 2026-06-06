import { crearSala, obtenerSalaPorId, actualizarSala } from "../../services/sala.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

export function renderSalaForm() {
  return `
<header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <nav class="hidden gap-2 md:flex items-center">
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/salas" data-link>Salas</a>
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>

<main class="mx-auto max-w-xl px-6 py-10 bg-slate-950 min-h-screen">
  <div class="rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl">
    <p class="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Administración</p>
    <h1 class="text-3xl font-black text-white mb-8" id="form-title">Nueva Sala</h1>

    <form id="sala-form" class="grid gap-6">
      <input type="hidden" id="sala-id" />

      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="nombre">Nombre de la Sala</label>
        <input id="nombre" type="text" placeholder="Ej. Sala 5 - VIP" required
          class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="capacidad">Capacidad (Asientos)</label>
        <input id="capacidad" type="number" min="1" placeholder="Ej. 100" required
          class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" />
      </div>

      <div id="form-error" class="hidden rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>

      <div class="flex gap-3 pt-4">
        <button type="submit" class="flex-1 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black hover:bg-amber-400 transition-colors">Guardar Sala</button>
        <a class="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition-colors" href="/salas" data-link>Cancelar</a>
      </div>
    </form>
  </div>
</main>`;
}

export async function setupSalaForm() {
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (id) {
    document.getElementById("form-title").textContent = "Editar Sala";
    try {
      const sala = await obtenerSalaPorId(id);
      document.getElementById("sala-id").value = sala.id;
      document.getElementById("nombre").value = sala.nombre;
      document.getElementById("capacidad").value = sala.capacidad;
    } catch {
      const eb = document.getElementById("form-error");
      eb.textContent = "Error al conectar con el servidor.";
      eb.classList.remove("hidden");
    }
  }

  document.getElementById("sala-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById("form-error");
    const salaId = document.getElementById("sala-id").value;
    const nombre = document.getElementById("nombre").value.trim();
    const capacidad = parseInt(document.getElementById("capacidad").value);

    if (!nombre || !capacidad) {
      errorBox.textContent = "Todos los campos son requeridos.";
      errorBox.classList.remove("hidden");
      return;
    }

    try {
      const data = { nombre, capacidad };
      if (salaId) await actualizarSala(salaId, data);
      else await crearSala(data);
      navigate("/salas");
    } catch {
      errorBox.textContent = "No se pudo guardar la sala.";
      errorBox.classList.remove("hidden");
    }
  });
}
