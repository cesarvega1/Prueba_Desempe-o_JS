import { crearPelicula, obtenerPeliculaPorId, actualizarPelicula } from "../../services/pelicula.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

export function renderPeliculaForm() {
  return `
<header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <nav class="hidden gap-2 md:flex items-center">
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/admin-peliculas" data-link>Catálogo</a>
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>

<main class="mx-auto max-w-2xl px-6 py-10 bg-slate-950 min-h-screen">
  <div class="rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl">
    <p class="text-xs font-bold uppercase tracking-widest text-red-500 mb-2">Administración</p>
    <h1 class="text-3xl font-black text-white mb-8" id="form-title">Nueva Película</h1>

    <form id="pelicula-form" class="grid gap-6">
      <input type="hidden" id="movie-id" />

      <div class="grid gap-4 md:grid-cols-2">
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-slate-400 mb-2" for="titulo">Título de la Película</label>
          <input id="titulo" type="text" placeholder="Ej. El Caballero de la Noche" required
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="genero">Género</label>
          <select id="genero" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" required>
            <option value="">Selecciona género...</option>
            <option value="Acción">Acción</option>
            <option value="Aventura">Aventura</option>
            <option value="Ciencia Ficción">Ciencia Ficción</option>
            <option value="Comedia">Comedia</option>
            <option value="Drama">Drama</option>
            <option value="Fantasía">Fantasía</option>
            <option value="Terror">Terror</option>
            <option value="Animación">Animación</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="duracion">Duración (minutos)</label>
          <input id="duracion" type="number" min="30" placeholder="Ej. 120" required
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="clasificacion">Clasificación</label>
          <select id="clasificacion" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" required>
            <option value="G">G (Todo público)</option>
            <option value="PG">PG (Guía paterna)</option>
            <option value="PG-13">PG-13 (+13 años)</option>
            <option value="R">R (Restringido)</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="imagen">URL del Póster</label>
          <input id="imagen" type="url" placeholder="https://..." required
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-slate-400 mb-2" for="sinopsis">Sinopsis</label>
          <textarea id="sinopsis" rows="4" placeholder="Breve descripción de la trama..." required
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors resize-none"></textarea>
        </div>
      </div>

      <div id="form-error" class="hidden rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>

      <div class="flex gap-3 pt-4 border-t border-slate-800">
        <button type="submit" class="flex-1 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-500 transition-all hover:scale-[1.02] active:scale-[0.98]">Guardar Película</button>
        <a class="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition-colors" href="/admin-peliculas" data-link>Cancelar</a>
      </div>
    </form>
  </div>
</main>`;
}

export async function setupPeliculaForm() {
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (id) {
    document.getElementById("form-title").textContent = "Editar Película";
    try {
      const p = await obtenerPeliculaPorId(id);
      document.getElementById("movie-id").value = p.id;
      document.getElementById("titulo").value = p.titulo;
      document.getElementById("genero").value = p.genero;
      document.getElementById("duracion").value = p.duracion;
      document.getElementById("sinopsis").value = p.sinopsis;
      document.getElementById("clasificacion").value = p.clasificacion;
      document.getElementById("imagen").value = p.imagen;
    } catch {
      const eb = document.getElementById("form-error");
      eb.textContent = "No se pudo cargar la película.";
      eb.classList.remove("hidden");
    }
  }

  document.getElementById("pelicula-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const eb = document.getElementById("form-error");
    const movieId = document.getElementById("movie-id").value;

    const pelicula = {
      titulo: document.getElementById("titulo").value.trim(),
      genero: document.getElementById("genero").value,
      duracion: parseInt(document.getElementById("duracion").value),
      sinopsis: document.getElementById("sinopsis").value.trim(),
      clasificacion: document.getElementById("clasificacion").value,
      imagen: document.getElementById("imagen").value.trim(),
    };

    try {
      if (movieId) {
        await actualizarPelicula(movieId, pelicula);
        console.log("Pelicula actualizada:", movieId);
      } else {
        await crearPelicula(pelicula);
        console.log("Pelicula creada");
      }
      navigate("/admin-peliculas");
    } catch (err) {
      eb.textContent = "Error: " + err.message;
      eb.classList.remove("hidden");
    }
  });
}
