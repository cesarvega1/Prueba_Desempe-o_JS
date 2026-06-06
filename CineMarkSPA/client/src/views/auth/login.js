import { loginUsuario, guardarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

export function renderLogin() {
  return `
<main class="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
  <div class="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-8">
    <div class="flex items-center justify-between mb-8">
      <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
      <a class="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/register" data-link>Registrarse</a>
    </div>
    <p class="text-xs font-bold uppercase tracking-widest text-red-400 mb-2">Inicio de sesión</p>
    <h1 class="text-3xl font-black text-white mb-1">Bienvenido de nuevo</h1>
    <p class="text-slate-400 text-sm mb-8">Accede a tu cuenta para ver la cartelera y tus reservas.</p>

    <div id="login-error" class="hidden mb-4 rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>

    <form id="login-form" class="grid gap-5">
      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="email">Correo</label>
        <input id="email" type="email" placeholder="usuario@CineMArkSPA.com"
          class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="password">Contraseña</label>
        <input id="password" type="password" placeholder="Tu contraseña"
          class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
      </div>
      <button type="submit" class="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-500">Entrar 🎬</button>
    </form>
    <p class="text-center text-sm text-slate-400 mt-6">¿No tienes cuenta? <a class="text-red-400 font-semibold hover:underline" href="/register" data-link>Regístrate</a></p>
  </div>
</main>`;
}

export function setupLogin() {
  const form = document.getElementById("login-form");
  const errorBox = document.getElementById("login-error");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    try {
      const usuario = await loginUsuario(email, password);
      if (!usuario) {
        errorBox.textContent = "Correo o contraseña incorrectos.";
        errorBox.classList.remove("hidden");
        return;
      }
      guardarSesion(usuario);
      navigate("/dashboard");
    } catch {
      errorBox.textContent = "No se pudo conectar con el servidor.";
      errorBox.classList.remove("hidden");
    }
  });
}
