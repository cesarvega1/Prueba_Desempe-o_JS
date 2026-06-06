import { obtenerSesion, cerrarSesion, guardarSesion } from "../../services/auth.service.js";
import { actualizarUsuario, eliminarUsuario } from "../../services/user.service.js";
import { navigate } from "../../router/router.js";

export function renderProfile() {
  const usuario = obtenerSesion();
  return `
<header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a class="text-xl font-black text-white" href="/" data-link>🎬 CineMArkSPA</a>
    <nav class="hidden gap-2 md:flex items-center">
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/dashboard" data-link>Dashboard</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/funciones" data-link>Cartelera</a>
      <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800" href="/reservas" data-link>Mis Reservas</a>
      <a class="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white" href="/profile" data-link>Perfil</a>
      ${usuario?.role.includes("ADMIN") ? `<a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-slate-800" href="/admin" data-link>Admin</a>` : ""}
      <a id="logout-btn" class="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-red-400 hover:bg-slate-800">Salir</a>
    </nav>
  </div>
</header>

<main class="mx-auto max-w-4xl px-6 py-10 bg-slate-950 min-h-screen">
  <div class="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
    <div class="rounded-2xl bg-red-600 p-8 text-white">
      <p class="text-xs font-bold uppercase tracking-widest text-red-200 mb-2">Cuenta</p>
      <h1 class="text-3xl font-black tracking-tight">Mi Perfil</h1>
      <p class="mt-2 text-red-100 text-sm">Actualiza tus datos personales.</p>
      <p class="mt-4 text-sm text-red-200">Rol: <strong class="text-white">${usuario?.role?.join(", ")}</strong></p>
    </div>

    <div class="rounded-2xl bg-slate-900 border border-slate-800 p-8">
      <div id="profile-success" class="hidden mb-4 rounded-xl bg-green-900/30 border border-green-700 px-4 py-3 text-sm text-green-400"></div>
      <div id="profile-error" class="hidden mb-4 rounded-xl bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400"></div>
      <form id="profile-form" class="grid gap-5">
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="name">Nombre</label>
          <input id="name" type="text" value="${usuario?.name || ""}"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="lastname">Apellido</label>
          <input id="lastname" type="text" value="${usuario?.lastName || ""}"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="profile-email">Correo</label>
          <input id="profile-email" type="email" value="${usuario?.email || ""}"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-400 mb-2" for="password-new">Nueva contraseña (opcional)</label>
          <input id="password-new" type="password" placeholder="Dejar vacío para no cambiar"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500" />
        </div>
        <div class="flex gap-3 pt-2 flex-wrap">
          <button type="submit" class="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-500">Guardar cambios</button>
          <button type="button" id="delete-account-btn" class="rounded-xl border border-red-900 px-5 py-3 text-sm font-bold text-red-400 hover:bg-red-900/30">Eliminar mi cuenta</button>
        </div>
      </form>
    </div>
  </div>
</main>`;
}

export function setupProfile() {
  const usuario = obtenerSesion();
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    cerrarSesion(); navigate("/login");
  });
  document.getElementById("profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const successBox = document.getElementById("profile-success");
    const errorBox = document.getElementById("profile-error");
    const datosActualizados = {
      ...usuario,
      name: document.getElementById("name").value.trim(),
      lastName: document.getElementById("lastname").value.trim(),
      email: document.getElementById("profile-email").value.trim(),
      password: document.getElementById("password-new").value.trim() || usuario.password,
    };
    try {
      const actualizado = await actualizarUsuario(usuario.id, datosActualizados);
      guardarSesion(actualizado);
      successBox.textContent = "Perfil actualizado correctamente.";
      successBox.classList.remove("hidden");
      errorBox.classList.add("hidden");
    } catch {
      errorBox.textContent = "Error al guardar los cambios.";
      errorBox.classList.remove("hidden");
      successBox.classList.add("hidden");
    }
  });
  document.getElementById("delete-account-btn").addEventListener("click", async () => {
    if (confirm("¿Seguro que quieres eliminar tu cuenta?")) {
      try {
        await eliminarUsuario(usuario.id);
        cerrarSesion();
        navigate("/login");
      } catch {
        alert("Error al eliminar la cuenta.");
      }
    }
  });
}
