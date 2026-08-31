<template>
    <div class="servicios-section">
        <div class="background-image"></div>
        <div class="overlay"></div>

        <div class="contenedor__servicios">
        <h2 class="titulo__contenedor__servicios">Nuestros servicios</h2>
        <h3 class="titulo__contenedor__servicios subtitulo">Servicios individuales y familiares</h3>

        <div class="slider-container">
            <button class="nav-button left" @click="scrollLeft">&#8592;</button>

            <div class="slider" ref="slider">
            <div class="Servicio" v-for="(servicio, index) in servicios" :key="index">
                <div class="flip-card">
                <div class="flip-card-inner">
                    <div class="flip-card-front">
                    <img :src="servicio.imagen" :alt="servicio.titulo" />
                    <div class="titulo-overlay">{{ servicio.titulo }}</div>
                    </div>
                    <div class="flip-card-back">
                    <h4 class="titulo__servicio">{{ servicio.titulo }}</h4>
                    <p class="descripcion__servicio">{{ servicio.descripcion }}</p>
                    <router-link :to="{ name: 'Iniciar_Sesion' }" class="btn-cita">Pedir cita</router-link>
                    </div>
                </div>
                </div>
            </div>
            </div>

            <button class="nav-button right" @click="scrollRight">&#8594;</button>
        </div>
        </div>
    </div>
</template>

<script>
    export default {
    data() {
        return {
        servicios: [
            {
            titulo: "Ansiedad",
            descripcion: "La ansiedad es una respuesta emocional caracterizada por sentimientos de preocupación...",
            imagen: "https://s1.abcstatics.com/abc/www/multimedia/bienestar/2024/01/18/ansiedad-123-RGOrXEMavnUWfZAOty5cI4N-1200x840@abc.jpg"
            },
            {
            titulo: "Depresión",
            descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo...",
            imagen: "https://psicologiablu.es/wp-content/uploads/2022/07/depresion-comun-denominador-y-como-podemos-ayudarte.jpg"
            },
            {
            titulo: "Estrés",
            descripcion: "Respuesta física y emocional ante demandas o presiones externas o internas.",
            imagen: "https://www.psicologos.com.co/site/article/55748/49718/woman-1733891-1920_ai1.jpg"
            },
            {
            titulo: "Duelo",
            descripcion: "Proceso emocional ante la pérdida significativa de alguien o algo importante.",
            imagen: "https://www.fundacionmlc.org/wp-content/uploads/2014/11/DEFINICION-758x1024.jpg"
            },
            {
            titulo: "Autoestima",
            descripcion: "Valoración personal positiva o negativa que una persona tiene sobre sí misma.",
            imagen: "https://img.freepik.com/vector-gratis/alta-autoestima-mujer-espejo_23-2148731985.jpg?w=360"
            },
            {
            titulo: "Terapia de pareja",
            descripcion: "Ayuda profesional a parejas para mejorar la comunicación y resolver conflictos.",
            imagen: "https://staticnew-prod.topdoctors.mx/files/Image/large/6f2e964ba9644b5637d9195caa957b98.jpg"
            }
        ]
        };
    },
    methods: {
        scrollLeft() {
        this.$refs.slider.scrollBy({ left: -320, behavior: 'smooth' });
        },
        scrollRight() {
        this.$refs.slider.scrollBy({ left: 320, behavior: 'smooth' });
        }
    }
    };
</script>

<style scoped>

    .servicios-section {
    position: relative;
    overflow: hidden;
    padding: 6rem 2rem;
    color: white;
    min-height: 100vh;
    }

    .background-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('https://media.licdn.com/dms/image/v2/C4E1BAQHwx2cY0Fi07w/company-background_10000/company-background_10000/0/1585358324983/universidad_catolica_luis_amigo_cover?e=2147483647&v=beta&t=qO_BYhHLoXZOaFk-iOg464pT5KKtPLDeq5eI-r7mRys');
    background-size: cover;
    background-position: center;
    z-index: -2;
    }

    .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: -1;
    }

    .contenedor__servicios {
    position: relative;
    z-index: 1;
    text-align: center;
    }

    .titulo__contenedor__servicios {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    }

    .subtitulo {
    font-size: 1.2rem;
    margin-bottom: 3rem;
    }

    .slider-container {
    display: flex;
    align-items: center;
    justify-content: center;
    }

    .slider {
    display: flex;
    gap: 2rem;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 1rem;
    width: 100%;
    max-width: 1200px;
    }

    .Servicio {
    flex: 0 0 auto;
    width: 260px;
    height: 320px;
    perspective: 1000px;
    }

    .flip-card {
    width: 100%;
    height: 100%;
    position: relative;
    }

    .flip-card-inner {
    width: 100%;
    height: 100%;
    transition: transform 0.6s ease;
    transform-style: preserve-3d;
    }

    .flip-card:hover .flip-card-inner {
    transform: rotateY(180deg); /* Giro horizontal */
    }

    .flip-card-front,
    .flip-card-back {
    backface-visibility: hidden;
    border-radius: 15px;
    overflow: hidden;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    }

    .flip-card-front {
    background: #fff;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    position: relative;
    }

    .flip-card-front img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    }

    .titulo-overlay {
    background-color: rgba(0, 0, 0, 0.6);
    color: white;
    padding: 0.5rem;
    width: 100%;
    text-align: center;
    position: relative;
    z-index: 2;
    }

    .flip-card-back {
    background-color: #fff;
    color: #000;
    transform: rotateY(180deg);
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    }

    .titulo__servicio {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    font-weight: bold;
    text-align: center;
    }

    .descripcion__servicio {
    font-size: 0.95rem;
    text-align: center;
    margin-bottom: 1rem;
    }

    .btn-cita {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    }

    .btn-cita:hover {
    background-color: #0056b3;
    }

    .nav-button {
    font-size: 2rem;
    background: transparent;
    color: white;
    border: none;
    cursor: pointer;
    }
</style>
