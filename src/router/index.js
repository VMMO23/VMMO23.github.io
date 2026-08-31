import { createRouter, createWebHistory } from 'vue-router';
import Inicio from '../views/Inicio.vue';
import Contacto from '../views/Contacto.vue';
import Servicios from '@/views/Servicios.vue';
import Articulos from '@/views/Articulos.vue';
import Sobre_Nosotros from '@/views/Sobre_Nosotros.vue';
import Inicio_servicios from '@/views/inicio_servicios.vue';
import Inicio_Articulos from '@/views/Inicio_Articulos.vue';
import Registrar from '../views/Registrar.vue';
import Iniciar_Sesion from '../views/Iniciar_Sesion.vue';
import OlvidarContrasena from '../views/OlvidarContrasena.vue';
import AgendarCita from '@/views/views_crud/AgendarCita.vue';
import Configuraciones from '@/views/views_crud/Configuraciones.vue';
import UsuarioInicio from '@/views/views_crud/UsuarioInicio.vue';
import Politica_Privacidad from '@/views/Politica_Privacidad.vue'
import Terminos from '@/views/Terminos.vue'
import Preguntas_Frecuentes from '@/views/Preguntas_Frecuentes.vue'

const routes = [
    { path: '/', name: 'Inicio', component: Inicio },
    { path: '/servicios', name: 'Servicios', component: Servicios },
    { path: '/inicio_servicios', name: 'inicio_servicios', component: Inicio_servicios},
    { path: '/Inicio_Articulos', name: 'Inicio_Articulos', component: Inicio_Articulos},
    { path: '/articulos', name: 'Articulos', component: Articulos },
    { path: '/sobre_nosotros', name: 'Sobre_Nosotros', component: Sobre_Nosotros },
    { path: '/contacto', name: 'Contacto', component: Contacto },
    { path: '/registrar', name: 'Registrar', component: Registrar },
    { path: '/iniciar_sesion', name: 'Iniciar_Sesion', component: Iniciar_Sesion},
    { path: '/olvidarcontrasena', name: 'OlvidarContrasena', component: OlvidarContrasena},
    { path: '/agendar_cita', component: AgendarCita },
    { path: '/configuraciones', component: Configuraciones },
    { path: '/usuario_inicio', component: UsuarioInicio },
    { path: '/politica_privacidad', component: Politica_Privacidad },
    { path: '/terminos', component: Terminos },
    { path: '/preguntas_frecuentes', component: Preguntas_Frecuentes },
];



const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior (to, from, savedPosition) {
        // Si hay posición guardada (volver atrás), úsala:
        if (savedPosition) {
        return savedPosition
        }
        // Si no, siempre ir al tope de la página:
        return { top: 0 }
    }
})

export default router;