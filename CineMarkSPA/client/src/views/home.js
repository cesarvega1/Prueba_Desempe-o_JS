import { obtenerSesion } from "../services/auth.service.js";
import { renderThemeToggle, setupThemeToggle } from "../utils/theme.js";

export function renderHome() {
  const usuario = obtenerSesion();
  return `
<header class="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-slate-900 dark:text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <div class="flex items-center gap-4">
      ${renderThemeToggle()}
      <nav class="hidden gap-3 md:flex">
        ${usuario
      ? `<a class="rounded-full bg-red-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-red-600/20 hover:bg-red-500 transition-all hover:scale-105" href="/dashboard" data-link>Ir al Dashboard</a>`
      : `<a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="/login" data-link>Iniciar sesión</a>
             <a class="rounded-full bg-red-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-red-600/20 hover:bg-red-500 transition-all hover:scale-105" href="/register" data-link>Registrarse</a>`
    }
      </nav>
    </div>
  </div>
</header>

<main class="bg-white dark:bg-slate-950 transition-colors">
  <section class="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-24">
    <!-- Hero Background -->
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-gradient-to-br from-red-600/20 via-transparent to-amber-500/10 dark:from-red-900/40 dark:via-transparent dark:to-slate-950"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent dark:from-slate-900/40"></div>
    </div>

    <div class="relative z-10 mx-auto max-w-4xl text-center">
      <span class="inline-block rounded-full bg-red-100 dark:bg-red-900/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-6 border border-red-200 dark:border-red-900/50">
        Experiencia Premium de Cine
      </span>
      <h1 class="text-5xl font-black tracking-tight text-slate-900 dark:text-white sm:text-7xl">
        La magia del cine en <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-500">un solo lugar.</span>
      </h1>
      <p class="mt-8 text-lg leading-8 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
        Reserva tus entradas para los últimos estrenos en las mejores salas. 
        Vive la experiencia CineMArkSPA con calidad IMAX y sonido envolvente.
      </p>
      <div class="mt-10 flex items-center justify-center gap-x-6">
         <a class="rounded-2xl bg-red-600 px-8 py-4 text-sm font-black text-white shadow-xl shadow-red-600/20 hover:bg-red-500 transition-all hover:scale-105 active:scale-95" 
            href="/funciones" data-link>🌟 Ver Cartelera</a>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-6 py-24">
    <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div class="rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 hover:border-red-500/50 transition-colors group">
        <div class="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-2xl mb-6 dark:group-hover:bg-red-900/50 group-hover:bg-red-200 transition-colors">🎞️</div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Últimas Películas</h3>
        <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Accede a los estrenos mundiales el mismo día de su lanzamiento con la mejor calidad.</p>
      </div>
      <div class="rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 hover:border-red-500/50 transition-colors group">
        <div class="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-2xl mb-6 dark:group-hover:bg-amber-900/50 group-hover:bg-amber-200 transition-colors">🏛️</div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Salas Premier</h3>
        <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Disfruta de nuestras salas IMAX, 3D Premium y VIP con atención personalizada.</p>
      </div>
      <div class="rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 hover:border-red-500/50 transition-colors group">
        <div class="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-2xl mb-6 dark:group-hover:bg-blue-900/50 group-hover:bg-blue-200 transition-colors">⚡</div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Reserva Rápida</h3>
        <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Nuestra SPA te permite reservar tus entradas en segundos desde cualquier dispositivo.</p>
      </div>
    </div>
  </section>
</main>
`;
}

export function setupHome() {
  setupThemeToggle();
}
