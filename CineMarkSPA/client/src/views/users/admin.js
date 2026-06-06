import { obtenerUsuarios, actualizarUsuario, eliminarUsuario } from "../../services/user.service.js";
import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";
import { renderThemeToggle, setupThemeToggle } from "../../utils/theme.js";

export function renderAdmin() {
  return `
<header class="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-slate-900 dark:text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <div class="flex items-center gap-4">
      ${renderThemeToggle()}
      <nav class="hidden gap-2 md:flex items-center">
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
        <a class="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black shadow-md shadow-amber-500/20" href="/admin" data-link>Admin</a>
        <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800">Salir</a>
      </nav>
    </div>
  </div>
</header>

<main class="mx-auto max-w-6xl px-6 py-10 bg-white dark:bg-slate-950 min-h-screen transition-colors">
  <section class="rounded-3xl bg-amber-500 px-8 py-10 text-black mb-8 shadow-xl shadow-amber-500/10">
    <p class="text-xs font-bold uppercase tracking-widest text-amber-900 mb-2">Rol Administrador</p>
    <h1 class="text-4xl font-black tracking-tight">Panel Administrativo</h1>
    <p class="mt-2 text-amber-900 font-medium">Gestiona usuarios, salas, cartelera y el catálogo de películas.</p>
  </section>

  <div class="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
    <div class="flex flex-col gap-8">
      <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
        <h2 class="font-bold text-slate-900 dark:text-white mb-6">Gestión de Cine</h2>
        <div class="grid gap-4">
          <a class="flex items-center gap-4 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm border border-slate-100 dark:border-slate-700 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 transition-all group" href="/admin-peliculas" data-link>
            <span class="text-2xl group-hover:scale-110 transition-transform">🍿</span>
            <div>
              <p class="font-bold text-sm">Gestionar Películas</p>
              <p class="text-xs opacity-60">Catálogo y pósters</p>
            </div>
          </a>
          <a class="flex items-center gap-4 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm border border-slate-100 dark:border-slate-700 hover:bg-amber-500 hover:text-black transition-all group" href="/salas" data-link>
            <span class="text-2xl group-hover:scale-110 transition-transform">🏛️</span>
            <div>
              <p class="font-bold text-sm">Gestionar Salas</p>
              <p class="text-xs opacity-60">Capacidad y espacios</p>
            </div>
          </a>
          <a class="flex items-center gap-4 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm border border-slate-100 dark:border-slate-700 hover:bg-red-600 hover:text-white transition-all group" href="/funciones" data-link>
            <span class="text-2xl group-hover:scale-110 transition-transform">🎬</span>
            <div>
              <p class="font-bold text-sm">Gestionar Cartelera</p>
              <p class="text-xs opacity-60">Horarios y precios</p>
            </div>
          </a>
        </div>
      </div>
      
      <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
        <h2 class="font-bold text-slate-900 dark:text-white mb-6">Métricas Rápidas</h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p class="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Usuarios</p>
            <p class="text-3xl font-black text-slate-900 dark:text-white mt-1" id="count-users">-</p>
          </div>
          <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p class="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Películas</p>
            <p class="text-3xl font-black text-slate-900 dark:text-white mt-1" id="count-movies">-</p>
          </div>
        </div>
      </div>
    </div>

    <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
      <div class="flex items-center justify-between mb-8">
        <h2 class="font-bold text-slate-900 dark:text-white">Usuarios registrados</h2>
        <span class="text-[10px] font-black text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-700 shadow-sm" id="user-stats">...</span>
      </div>
      <div id="lista-usuarios" class="grid gap-4">
        <p class="text-slate-400 dark:text-slate-600 text-sm">Cargando...</p>
      </div>
    </div>
  </div>
</main>`;
}

export async function setupAdmin() {
  setupThemeToggle();
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });
  await cargarUsuarios();

  try {
    const { obtenerPeliculas } = await import("../../services/pelicula.service.js");
    const [usuarios, peliculas] = await Promise.all([obtenerUsuarios(), obtenerPeliculas()]);
    document.getElementById("count-users").textContent = usuarios.length;
    document.getElementById("count-movies").textContent = peliculas.length;
    document.getElementById("user-stats").textContent = `${usuarios.length} total`;
  } catch { /* ignorar */ }
}

async function cargarUsuarios() {
  const listaEl = document.getElementById("lista-usuarios");
  try {
    const usuarios = await obtenerUsuarios();
    if (usuarios.length === 0) {
      listaEl.innerHTML = `<p class="text-slate-400 text-sm p-10 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">No hay usuarios registrados.</p>`;
      return;
    }
    listaEl.innerHTML = usuarios.map(u => `
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition-all hover:border-amber-500/50">
        <div>
          <div class="flex items-center gap-3">
            <p class="font-bold text-slate-900 dark:text-white text-sm">${u.name} ${u.lastName}</p>
            ${u.role?.[0] === "ADMIN" ? '<span class="text-[9px] bg-amber-500/10 text-amber-600 dark:text-amber-500 px-2 py-0.5 rounded-full border border-amber-500/20 font-black tracking-widest uppercase">ADMIN</span>' : ''}
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">${u.email}</p>
        </div>
        <div class="flex gap-2 flex-wrap items-center">
          <button class="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-[10px] font-black text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors uppercase tracking-widest"
            data-toggle-rol="${u.id}" data-current-role="${u.role?.[0]}">Cambiar rol</button>
          <button class="rounded-xl border border-red-100 dark:border-red-900/30 px-3 py-1.5 text-[10px] font-black text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors uppercase tracking-widest"
            data-delete-user="${u.id}">Eliminar</button>
        </div>
      </div>
    `).join("");

    listaEl.querySelectorAll("[data-toggle-rol]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-toggle-rol");
        const nuevoRol = btn.getAttribute("data-current-role") === "ADMIN" ? "USER" : "ADMIN";
        const usuario = usuarios.find(u => String(u.id) === String(id));
        await actualizarUsuario(id, { ...usuario, role: [nuevoRol] });
        await cargarUsuarios();
        setupAdmin();
      });
    });

    listaEl.querySelectorAll("[data-delete-user]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-delete-user");
        if (confirm("¿Eliminar este usuario?")) {
          await eliminarUsuario(id);
          await cargarUsuarios();
          setupAdmin();
        }
      });
    });
  } catch {
    listaEl.innerHTML = `<p class="text-red-400 text-sm font-bold p-5 text-center">Error al conectar con la API.</p>`;
  }
}
