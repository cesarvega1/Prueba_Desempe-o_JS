import { renderLogin, setupLogin } from "../views/auth/login.js";
import { renderNotFound } from "../views/auth/not-found.js";
import { renderRegister, setupRegister } from "../views/auth/register.js";
import { renderHome, setupHome } from "../views/home.js";
import { renderFuncion, setupFuncion } from "../views/funciones/funcion.js";
import { renderFuncionForm, setupFuncionForm } from "../views/funciones/funcion-form.js";
import { renderReserva, setupReserva } from "../views/reservas/reserva.js";
import { renderReservaForm, setupReservaForm } from "../views/reservas/reserva-form.js";
import { renderAdmin, setupAdmin } from "../views/users/admin.js";
import { renderDashboard, setupDashboard } from "../views/users/dashboard.js";
import { renderProfile, setupProfile } from "../views/users/profile.js";
import { renderSala, setupSala } from "../views/salas/sala.js";
import { renderSalaForm, setupSalaForm } from "../views/salas/sala-form.js";
import { renderPelicula, setupPelicula } from "../views/peliculas/pelicula.js";
import { renderPeliculaForm, setupPeliculaForm } from "../views/peliculas/pelicula-form.js";

const routes = {
  "/": {
    render: renderHome,
    setup: setupHome,
  },

  "/login": {
    render: renderLogin,
    setup: setupLogin,
  },

  "/register": {
    render: renderRegister,
    setup: setupRegister,
  },

  "/dashboard": {
    render: renderDashboard,
    setup: setupDashboard,
    protected: true,
  },

  "/admin": {
    render: renderAdmin,
    setup: setupAdmin,
    protected: true,
    adminOnly: true,
  },

  "/notFound": {
    render: renderNotFound,
  },

  "/funciones": {
    render: renderFuncion,
    setup: setupFuncion,
    protected: true,
  },

  "/funcion-form": {
    render: renderFuncionForm,
    setup: setupFuncionForm,
    protected: true,
    adminOnly: true,
  },

  "/salas": {
    render: renderSala,
    setup: setupSala,
    protected: true,
    adminOnly: true,
  },

  "/sala-form": {
    render: renderSalaForm,
    setup: setupSalaForm,
    protected: true,
    adminOnly: true,
  },

  "/admin-peliculas": {
    render: renderPelicula,
    setup: setupPelicula,
    protected: true,
    adminOnly: true,
  },

  "/pelicula-form": {
    render: renderPeliculaForm,
    setup: setupPeliculaForm,
    protected: true,
    adminOnly: true,
  },

  "/reservas": {
    render: renderReserva,
    setup: setupReserva,
    protected: true,
  },

  "/reserva-form": {
    render: renderReservaForm,
    setup: setupReservaForm,
    protected: true,
  },

  "/profile": {
    render: renderProfile,
    setup: setupProfile,
    protected: true,
  },
};

export default routes;
