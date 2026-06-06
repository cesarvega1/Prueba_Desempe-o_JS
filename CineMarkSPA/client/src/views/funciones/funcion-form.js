import { crearFuncion, obtenerFuncionPorId, actualizarFuncion, obtenerSalas } from "../../services/funcion.service.js";
import { obtenerPeliculas } from "../../services/pelicula.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

export function renderFuncionForm() {
  return `
<header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <nav class="hidden gap-2 md:flex items-center">
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-slate-800" href="/admin" data-link>Admin</a>
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>

<main class="mx-auto max-w-2xl px-6 py-10 bg-slate-950 min-h-screen">
  <div class="rounded-2xl bg-slate-900 border border-slate-800 p-8">
    <p class="text-xs font-bold uppercase tracking-widest text-red-400 mb-2">Panel Admin</p>
    <h1 class="text-3xl font-black text-white mb-8" id="form-title">Nueva Función</h1>

    <form id="funcion-form" class="grid gap-5">
      <input type="hidden" id="funcion-id" />

      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="pelicula-id">Película</label>
        <select id="pelicula-id" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" required>
          <option value="">Selecciona una película...</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="sala-id">Sala</label>
        <select id="sala-id" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" required>
          <option value="">Selecciona una sala...</option>
        </select>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="fecha">Fecha</label>
          <input id="fecha" type="date" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="hora">Hora</label>
          <input id="hora" type="time" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" required />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="precio">Precio (COP)</label>
          <input id="precio" type="number" min="1000" step="500" placeholder="Ej. 18000"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="estado">Estado</label>
          <select id="estado" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500">
            <option value="Activa">Activa</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>
      </div>

      <div id="form-error" class="hidden rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>

      <div class="flex gap-3 pt-2">
        <button type="submit" class="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-500">Guardar función</button>
        <a class="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/funciones" data-link>Cancelar</a>
      </div>
    </form>
  </div>
</main>`;
}

export async function setupFuncionForm() {
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  let salasData = [];
  try {
    const [peliculas, salas] = await Promise.all([obtenerPeliculas(), obtenerSalas()]);
    salasData = salas;
    const selectPeli = document.getElementById("pelicula-id");
    const selectSala = document.getElementById("sala-id");
    peliculas.forEach(p => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${p.titulo} (${p.duracion} min)`;
      selectPeli.appendChild(opt);
    });
    salas.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.nombre} — cap. ${s.capacidad}`;
      selectSala.appendChild(opt);
    });
  } catch { /* continúa sin datos */ }

  const params = new URLSearchParams(window.location.search);
  const funcionId = params.get("id");
  let funcionPrevia = null;

  if (funcionId) {
    document.getElementById("form-title").textContent = "Editar Función";
    try {
      funcionPrevia = await obtenerFuncionPorId(funcionId);
      document.getElementById("funcion-id").value = funcionPrevia.id;
      document.getElementById("pelicula-id").value = funcionPrevia.peliculaId;
      document.getElementById("sala-id").value = funcionPrevia.salaId;
      document.getElementById("fecha").value = funcionPrevia.fecha;
      document.getElementById("hora").value = funcionPrevia.hora;
      document.getElementById("precio").value = funcionPrevia.precio;
      document.getElementById("estado").value = funcionPrevia.estado || "Activa";
    } catch {
      const eb = document.getElementById("form-error");
      eb.textContent = "No se pudo cargar la función.";
      eb.classList.remove("hidden");
    }
  }

  document.getElementById("funcion-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById("form-error");
    const id = document.getElementById("funcion-id").value;
    const peliculaId = Number(document.getElementById("pelicula-id").value);
    const salaId = Number(document.getElementById("sala-id").value);
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const precio = Number(document.getElementById("precio").value);
    const estado = document.getElementById("estado").value;

    if (!peliculaId || !salaId || !fecha || !hora || !precio) {
      errorBox.textContent = "Todos los campos son obligatorios.";
      errorBox.classList.remove("hidden");
      return;
    }

    try {
      const sala = salasData.find(s => s.id === salaId);
      const capacidadTotal = sala ? sala.capacidad : 0;

      const funcion = {
        peliculaId,
        salaId,
        fecha,
        hora,
        precio,
        estado
      };

      if (id) {
        // En edición, si no existían estos campos, los inicializamos
        // Si ya existían, los mantenemos (a menos que la sala cambie, simplificamos asumiendo que no cambia capacidad a mitad de vida)
        funcion.capacidadTotal = funcionPrevia.capacidadTotal || capacidadTotal;
        funcion.cuposDisponibles = funcionPrevia.cuposDisponibles !== undefined ? funcionPrevia.cuposDisponibles : capacidadTotal;
        await actualizarFuncion(id, funcion);
      } else {
        // Nueva función
        funcion.capacidadTotal = capacidadTotal;
        funcion.cuposDisponibles = capacidadTotal;
        await crearFuncion(funcion);
      }
      navigate("/funciones");
    } catch {
      errorBox.textContent = "Error al guardar la función.";
      errorBox.classList.remove("hidden");
    }
  });
}
