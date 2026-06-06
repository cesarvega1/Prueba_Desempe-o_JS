import { registrarUsuario, guardarSesion } from "../../services/auth.service.js";
import { navigate } from "../../router/router.js";

export function renderRegister() {
  return `
<main class="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
  <div class="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-8">
    <div class="flex items-center justify-between mb-8">
      <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
      <a class="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/login" data-link>Ya tengo cuenta</a>
    </div>
    <p class="text-xs font-bold uppercase tracking-widest text-red-400 mb-2">Registro</p>
    <h1 class="text-3xl font-black text-white mb-1">Crear cuenta</h1>
    <p class="text-slate-400 text-sm mb-8">Únete y empieza a reservar tus entradas favoritas.</p>

    <div id="register-error" class="hidden mb-4 rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>

    <form id="register-form" class="grid gap-5">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="register-name">Nombre</label>
          <input id="register-name" type="text" placeholder="Tu nombre"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="register-lastname">Apellido</label>
          <input id="register-lastname" type="text" placeholder="Tu apellido"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-400 mb-2" for="register-email">Correo</label>
        <input id="register-email" type="email" placeholder="usuario@gmail.com"
          class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="register-password">Contraseña</label>
          <input id="register-password" type="password" placeholder="Contraseña"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="register-role">Rol</label>
          <select id="register-role" class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500">
            <option>USER</option>
            <option>ADMIN</option>
          </select>
        </div>
      </div>
      <button type="submit" class="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-500">Registrarme 🎟️</button>
    </form>
    <p class="text-center text-sm text-slate-400 mt-6">¿Ya tienes cuenta? <a class="text-red-400 font-semibold hover:underline" href="/login" data-link>Inicia sesión</a></p>
  </div>
</main>`;
}

export function setupRegister() {
  const form = document.getElementById("register-form");
  const errorBox = document.getElementById("register-error");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nombre = document.getElementById("register-name").value.trim();
    const apellido = document.getElementById("register-lastname").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value.trim();
    const role = document.getElementById("register-role").value;
    if (!nombre || !apellido || !email || !password) {
      errorBox.textContent = "Por favor completa todos los campos.";
      errorBox.classList.remove("hidden");
      return;
    }
    try {
      const usuarioCreado = await registrarUsuario({ name: nombre, lastName: apellido, email, password, role: [role] });
      guardarSesion(usuarioCreado);
      navigate("/dashboard");
    } catch {
      errorBox.textContent = "No se pudo registrar. Intenta de nuevo.";
      errorBox.classList.remove("hidden");
    }
  });
}
