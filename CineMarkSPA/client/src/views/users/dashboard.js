import { obtenerSesion, cerrarSesion } from "../../services/auth.service.js";
import { obtenerReservasPorUsuario } from "../../services/reserva.service.js";
import { obtenerFunciones } from "../../services/funcion.service.js";
import { navigate } from "../../router/router.js";
import { renderThemeToggle, setupThemeToggle } from "../../utils/theme.js";

export function renderDashboard() {
  const usuario = obtenerSesion();
  return `
<header class="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-slate-900 dark:text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <div class="flex items-center gap-4">
      ${renderThemeToggle()}
      <nav class="hidden gap-2 md:flex items-center">
        <a class="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-red-600/20" href="/dashboard" data-link>Dashboard</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/reservas" data-link>Mis Reservas</a>
        <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" href="/profile" data-link>Perfil</a>
        ${usuario?.role.includes("ADMIN") ? `<a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800" href="/admin" data-link>Admin</a>` : ""}
        <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800">Salir</a>
      </nav>
    </div>
  </div>
</header>

<main class="mx-auto max-w-6xl px-6 py-10 bg-white dark:bg-slate-950 min-h-screen transition-colors">
  <section class="rounded-3xl bg-red-600 px-8 py-10 text-white mb-8 shadow-xl shadow-red-600/10">
    <p class="text-xs font-bold uppercase tracking-widest text-red-100 mb-2">Panel principal</p>
    <h1 class="text-4xl font-black tracking-tight">Bienvenido, ${usuario?.name}.</h1>
    <p class="mt-2 text-red-500 bg-white/20 w-fit px-3 py-1 rounded-full text-sm font-bold">Tu resumen de actividad en CineMArkSPA.</p>
  </section>

  <div class="grid gap-6 md:grid-cols-3 mb-8">
    <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
      <p class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Total Reservas</p>
      <p class="text-5xl font-black text-slate-900 dark:text-white" id="count-total">...</p>
    </div>
    <div class="rounded-3xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 p-8 shadow-sm">
      <p class="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-widest mb-4">Confirmadas</p>
      <p class="text-5xl font-black text-green-600 dark:text-green-400" id="count-confirmadas">...</p>
    </div>
    <div class="rounded-3xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 p-8 shadow-sm">
      <p class="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-widest mb-4">Canceladas</p>
      <p class="text-5xl font-black text-red-600 dark:text-red-400" id="count-canceladas">...</p>
    </div>
  </div>

  <div class="grid gap-8 md:grid-cols-2">
    <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8">
      <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-6">Accesos rápidos</h2>
      <div class="grid gap-4">
        <a class="flex items-center gap-4 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm border border-slate-100 dark:border-slate-700 hover:border-red-500 dark:hover:border-red-500 transition-all hover:scale-[1.02]" href="/funciones" data-link>
          <span class="text-2xl">🎬</span>
          <div>
            <p class="font-bold text-slate-900 dark:text-white text-sm">Ver Cartelera</p>
            <p class="text-xs text-slate-500">Funciones hoy</p>
          </div>
        </a>
        <a class="flex items-center gap-4 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm border border-slate-100 dark:border-slate-700 hover:border-red-500 dark:hover:border-red-500 transition-all hover:scale-[1.02]" href="/reservas" data-link>
          <span class="text-2xl">🎟️</span>
          <div>
            <p class="font-bold text-slate-900 dark:text-white text-sm">Mis Reservas</p>
            <p class="text-xs text-slate-500">Tus tickets</p>
          </div>
        </a>
      </div>
    </div>

    <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8">
      <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-6">Próximas funciones</h2>
      <div id="proximas-funciones" class="grid gap-4">
        <p class="text-slate-400 dark:text-slate-600 text-sm italic">Cargando...</p>
      </div>
    </div>
  </div>
</main>`;
}

export async function setupDashboard() {
  const usuario = obtenerSesion();
  setupThemeToggle();
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });

  try {
    const [reservas, funciones] = await Promise.all([
      obtenerReservasPorUsuario(usuario.id),
      obtenerFunciones()
    ]);
    const confirmadas = reservas.filter(r => r.estado === "Confirmada").length;
    const canceladas = reservas.filter(r => r.estado === "Cancelada").length;
    document.getElementById("count-total").textContent = reservas.length;
    document.getElementById("count-confirmadas").textContent = confirmadas;
    document.getElementById("count-canceladas").textContent = canceladas;

    const hoy = new Date().toISOString().split("T")[0];
    const proximas = funciones.filter(f => f.fecha >= hoy).slice(0, 3);
    const proximo = document.getElementById("proximas-funciones");
    if (proximas.length === 0) {
      proximo.innerHTML = `<p class="text-slate-400 text-sm">No hay funciones próximas.</p>`;
      return;
    }
    proximo.innerHTML = proximas.map(f => `
      <div class="flex items-center justify-between bg-white dark:bg-slate-800 rounded-2xl px-5 py-4 shadow-sm border border-slate-100 dark:border-slate-700">
        <div>
          <p class="text-sm text-slate-900 dark:text-white font-bold">📅 ${f.fecha} — ${f.hora}</p>
          <p class="text-xs text-slate-500 font-medium mt-0.5">$${f.precio.toLocaleString()}</p>
        </div>
        <a class="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-500 transition-transform active:scale-95 shadow-md shadow-red-600/10"
           href="/reserva-form?funcionId=${f.id}" data-link>Reservar</a>
      </div>
    `).join("");
  } catch {
    document.getElementById("count-total").textContent = "0";
    document.getElementById("count-confirmadas").textContent = "0";
    document.getElementById("count-canceladas").textContent = "0";
  }
}
