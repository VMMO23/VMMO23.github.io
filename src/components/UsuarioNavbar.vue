<template>
  <nav class="usuario-navbar">
    <ul class="usuario-navbar__list">
      <li class="usuario-navbar__item usuario-navbar__item--citas" @click="irACitas">
        📅 Agendar Cita
      </li>
      <li class="usuario-navbar__item usuario-navbar__item--config" @click="irAConfiguraciones">
        ⚙️ Configuraciones
      </li>
      <li class="usuario-navbar__item usuario-navbar__item--logout" @click="cerrarSesion">
        🚪 Cerrar Sesión
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'UsuarioNavbar',
  methods: {
    irACitas() {
      this.$router.push('/agendar_cita');
    },
    irAConfiguraciones() {
      this.$router.push('/configuraciones');
    },
    cerrarSesion() {
      localStorage.removeItem('usuarioLogueado');
      this.$router.push('/Iniciar_Sesion');
    }
  }
}
</script>

<style scoped>
.usuario-navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 220px;
  height: 100vh;
  background-color: #34718a;
  padding: 2rem 1rem;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
  z-index: 1000;
}

.usuario-navbar__list {
  list-style: none;
  margin: 0;
  padding: 0px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 220px;
  background-color: transparent;
}
.usuario-navbar__item {
  background-color: transparent;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: 1px solid rgba(0,0,0,0.05);
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    padding-left 0.3s ease;
}

/* Hover común */
.usuario-navbar__item:hover {
  background-color: #2a5c70;
  color: #ffffff;
  padding-left: 1.5rem;
}
</style>
