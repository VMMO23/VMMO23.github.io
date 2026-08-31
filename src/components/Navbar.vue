
<!-- ESTE COMPONENTE NO SE ESTA LLAMANDO AUN -->
<template>
    <div class="menu">
        <nav class="menu__nav">
            <ul class="menu__list">
                <li class="menu__item"><router-link to="/" active-class="activo">Inicio</router-link></li>
                <li class="menu__item"><router-link to="/Servicios" active-class="activo">Servicios</router-link></li>
                <li class="menu__item"><router-link to="/Articulos" active-class="activo">Artículos</router-link></li>
                <li class="menu__item"><router-link to="/Contacto" active-class="activo">Contacto</router-link></li>
                <li class="menu__item"><router-link to="/Sobre_Nosotros" active-class="activo">Sobre Nosotros</router-link></li>
            
                <li class="menu__item">
                    <button class="menu__button">
                        Registrar
                    </button>
                </li>
        
                <li class="menu__item">
                    <button class="menu__button"> Iniciar Sesión </button>
                </li>
            </ul>
        </nav>
    </div>
</template>
