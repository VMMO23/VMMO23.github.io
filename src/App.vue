<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Footer from './components/Footer.vue'
import ChatPopup from "./components/ChatPopup.vue"

const route = useRoute()

const showHeader = computed(() => {
  return !['/usuario_inicio', '/agendar_cita', '/configuraciones'].includes(route.path)
})

</script>

<template>
  <header v-if="showHeader">
    <div class="menu">
      <nav class="menu__nav">
        <ul class="menu__list">
          <li class="menu__item"><router-link to="/" active-class="activo">Inicio</router-link></li>
          <li class="menu__item"><router-link to="/Servicios" active-class="activo">Servicios</router-link></li>
          <li class="menu__item"><router-link to="/Articulos" active-class="activo">Artículos</router-link></li>
          <li class="menu__item"><router-link to="/Contacto" active-class="activo">Contacto</router-link></li>
          <li class="menu__item"><router-link to="/Sobre_Nosotros" active-class="activo">Sobre Nosotros</router-link></li>
          <li class="menu__item">
            <router-link to="/Registrar" class="menu__button">
              Registrar
            </router-link>
          </li>
          <li class="menu__item">
            <router-link to="/Iniciar_Sesion" class="menu__button">
              Iniciar Sesión
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </header>

  <main>
    <router-view />
    <ChatPopup />
  </main>

  <footer v-if="showHeader">
    <Footer />
  </footer>
</template>

<style>

header {
  position: sticky;
  top: 0;
  z-index: 999;
  background-color: white;
}

.menu__button {
  background-color: #f57c00;
  color: #fff;
  border: transparent;
  border-radius: 5px;
  padding: 8px 16px;
  margin-left: 10px;
}

.menu__button:hover {
  color: #fff;
  background-color: darkorange;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }
}
</style>
