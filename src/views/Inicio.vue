<template>
    <!-- Video de fondo con texto -->
    <div class="video-fondo">
        <video autoplay muted loop class="video" playsinline>
        <source src="../../public/videos/DSC_0790.mp4" type="video/mp4" />
        Tu navegador no soporta video HTML5.
        </video>
        <div class="capa-oscura"></div>
        <div class="contenido-superpuesto">
        <h1 class="titulo">Bienvenidos a nuestro Consultorio de Psicología Luis Amigó</h1>
        <p class="parrafo__principal">Ofrecemos atención psicológica de calidad para ayudarte a alcanzar tu bienestar emocional y mental.</p>
        <div class="botones">
                <button class="boton__central" @click="irAInicioSesion">Agenda tu Cita</button>
                <button class="boton__central" @click="irASobreNosotros">Conoce más</button>
        </div>
        </div>
    </div>

    <!-- Contenedor principal para videos e imagen -->
    <div class="contenedor-principal">
        <!-- Primer video con texto -->
        <section class="video-texto">
        <div class="video-container">
            <video class="media" controls autoplay muted loop>
            <source src="../../public/videos/DSC_0139.mp4" type="video/mp4" />
            Tu navegador no soporta la reproducción de video.
            </video>
        </div>
        <div class="texto-container">
            <h2 class="subtitulo-profesional">¿Por qué elegirnos?</h2>
            <p class="parrafo__inicio">Optar por nuestro consultorio significa elegir un equipo de profesionales altamente capacitados que se dedican a tu bienestar emocional. Nos destacamos por nuestro enfoque humano y personalizado, adaptando cada sesión a tus necesidades específicas. Además, contamos con practicantes altamente competentes que aportan frescura y nuevas perspectivas a nuestro equipo. Utilizamos tecnología moderna para ofrecerte las mejores herramientas y recursos en tu proceso terapéutico. Tu salud mental es nuestra prioridad, y estamos aquí para acompañarte en cada paso de tu camino hacia el bienestar.</p>
        </div>
        </section>

        <!-- Segundo video con texto -->
        <section class="video-texto">
        <div class="video-container">
            <video class="media" controls autoplay muted loop>
            <source src="../../public/videos/Psicologia.mp4" type="video/mp4" />
            Tu navegador no soporta la reproducción de video.
            </video>
        </div>
        <div class="texto-container">
            <h2 class="subtitulo-profesional">Comprometidos con tu salud mental</h2>
            <p class="parrafo__inicio">En nuestro consultorio, brindamos una atención ética, empática y basada en evidencia, acompañándote en cada paso hacia tu bienestar. Nuestro equipo, que incluye a estudiantes de décimo que forman parte del laboratorio de psicología, aporta una perspectiva fresca y dinámica. Estos practicantes, bajo la supervisión de profesionales experimentados, están comprometidos en ofrecerte el apoyo necesario mientras desarrollan sus habilidades en un entorno real. Juntos, trabajamos para que te sientas comprendido y respaldado en tu proceso terapéutico. ¡Tu salud mental es nuestra prioridad!</p>
        </div>
        </section>

        <!-- Imagen con texto -->
        <section class="foto-texto">
        <div class="foto">
            <img src="../../public/imagenes2/DSC_0104 (3).JPG" alt="Consultorio" class="media" />
        </div>
        <div class="texto">
            <h2 class="subtitulo-profesional">Sobre Nuestro Espacio</h2>
            <p class="parrafo__inicio">En nuestro consultorio, ubicado en Apartadó, Antioquia, encontrarás un ambiente acogedor, seguro y privado, ideal para tu proceso terapéutico. Nos esforzamos por crear un espacio donde te sientas cómodo y respetado, garantizando tu confidencialidad en todo momento. Contamos con profesionales altamente capacitados que ofrecen una variedad de servicios adaptados a tus necesidades, incluyendo terapia individual, de pareja y grupal. Nuestro compromiso es acompañarte en cada paso de tu camino hacia el bienestar emocional, proporcionándote las herramientas necesarias para enfrentar tus desafíos. Tu salud mental es nuestra prioridad.</p>
        </div>
        </section>
    </div>
</template>

<script>
    export default {

        methods: {
        irAInicioSesion() {
            this.$router.push({ name: 'Iniciar_Sesion' });
        },
        irASobreNosotros() {
            this.$router.push({ name: 'Sobre_Nosotros' });
        }
        }
    };
</script>

<style scoped>
    .video-fondo {
    position: relative;
    height: 80vh;
    overflow: hidden;
    }
    .video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    }
    .capa-oscura {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    }
    .contenido-superpuesto {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    color: white;
    }
    .titulo {
    font-size: 3rem;
    margin-bottom: 1rem;
    }
    .parrafo__principal {
    font-size: 1.4rem;
    margin-bottom: 2rem;
    }
    .botones {
    display: flex;
    justify-content: center;
    gap: 1rem;
    }
    .boton__central:hover{
        cursor: pointer;
    }
    .link-button {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    background-color: #0A2E66;
    color: #fff;
    font-weight: bold;
    transition: background-color 0.3s ease;
    }
    .link-button:hover {
    background-color: #092852;
    }
    /* Estilos para el contenedor principal */
    .contenedor-principal {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 2rem;
    margin: 3rem 3.5rem;
    border-radius: 8px;
    background-color: #fff;
    }
    .video-texto,
    .foto-texto {
    display: flex;
    align-items: center;
    padding: 2rem 0;
    gap: 2rem;
    }
    .video-container,
    .foto {
    flex: 1;
    }
    .texto-container,
    .texto {
    flex: 1;
    }
    .media {
    width: 100%;
    height: 315px;
    object-fit: cover;
    border-radius: 6px;
    }
    /* Subtítulos profesionales en azul oscuro */
    .subtitulo-profesional {
    color: #0A2E66;
    margin-bottom: 1rem;
    }

    .parrafo__inicio{
        text-align: justify;
    }
</style>
