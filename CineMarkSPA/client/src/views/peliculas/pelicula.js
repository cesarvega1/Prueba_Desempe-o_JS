import { obtenerPeliculas, eliminarPelicula } from "../../services/pelicula.service.js";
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
      <a class="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white" href="/admin-peliculas" data-link>Películas</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-slate-800" href="/admin" data-link>Admin</a>
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>`;
}

export function renderPelicula() {
  return `
${navBar(obtenerSesion())}
<main class="mx-auto max-w-6xl px-6 py-10 bg-slate-950 min-h-screen">
  <section class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between rounded-2xl bg-red-600 px-8 py-10 text-white mb-8 border border-red-500/20 shadow-xl shadow-red-900/10">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-red-200 mb-2">Catálogo</p>
      <h1 class="text-4xl font-black tracking-tight text-white">Gestión de Películas</h1>
      <p class="mt-2 text-red-100">Administra las películas disponibles en el cine.</p>
    </div>
    <a class="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-all hover:scale-105 active:scale-95"
       href="/pelicula-form" data-link>+ Nueva Película</a>
  </section>

  <div id="lista-admin-peliculas" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    <p class="text-slate-400">Cargando catálogo...</p>
  </div>
</main>`;
}

export async function setupPelicula() {
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  const lista = document.getElementById("lista-admin-peliculas");
  try {
    const peliculas = await obtenerPeliculas();
    if (peliculas.length === 0) {
      lista.innerHTML = `<div class="col-span-full py-20 text-center border border-dashed border-slate-800 rounded-2xl"><p class="text-slate-400">No hay películas registradas.</p></div>`;
      return;
    }

    lista.innerHTML = peliculas.map(p => `
      <article class="group relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col transition-all hover:border-red-500/50">
        <div class="aspect-[2/3] w-full overflow-hidden">
          <img src="${p.imagen || 'https://via.placeholder.com/400x600'}" alt="${p.titulo}" class="w-full h-full object-cover transition-transform group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
        </div>
        <div class="p-4 flex flex-col flex-1">
          <span class="text-[10px] bg-red-600/20 text-red-400 border border-red-600/30 px-2 py-0.5 rounded-full font-bold uppercase w-fit mb-2">${p.genero}</span>
          <h2 class="text-lg font-bold text-white line-clamp-1">${p.titulo}</h2>
          <p class="text-xs text-slate-500 mt-1">${p.duracion} min | ${p.clasificacion}</p>
          
          <div class="flex gap-2 mt-4 pt-4 border-t border-slate-800">
            <a class="flex-1 rounded-lg border border-slate-700 px-3 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 text-center transition-colors"
               href="/pelicula-form?id=${p.id}" data-link>Editar</a>
            <button class="rounded-lg border border-red-900 px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-900/30 transition-colors"
               data-delete-movie="${p.id}">Eliminar</button>
          </div>
        </div>
      </article>
    `).join("");

    lista.querySelectorAll("[data-delete-movie]").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        const id = btn.getAttribute("data-delete-movie");
        if (confirm("¿Estás seguro de eliminar esta película? Esto podría invalidar funciones existentes.")) {
          try {
            await eliminarPelicula(id);
            await setupPelicula();
          } catch (err) {
            alert("Error al eliminar: " + err.message);
          }
        }
      });
    });
  } catch {
    lista.innerHTML = `<p class="text-red-400">Error al cargar el catálogo.</p>`;
  }
}
