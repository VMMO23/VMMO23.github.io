import './assets/main.css'
import './assets/navbar.css'
import './assets/inicio.css'
import './assets/servicios_articulos.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
