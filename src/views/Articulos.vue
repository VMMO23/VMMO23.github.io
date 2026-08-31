<template>
    <div class="contenedor__servicios">
        <h2 class="titulo__contenedor__servicios titulo__contenedor--1">Artículos</h2>
        <h3 class="titulo__contenedor__servicios">Recientes</h3>

        <div class="slider-container">
        <button class="nav-button left" @click="scrollLeft('slider')">←</button>

        <div class="slider" ref="slider">
            <div class="Servicio" v-for="(servicio, index) in ServiciosSlider0" :key="'slider-' + index">
            <img class="img__servicio" :src="servicio.imagen" :alt="servicio.titulo" />
            <h4 class="titulo__servicio">{{ servicio.titulo }}</h4>
            <p class="descripcion__servicio">{{ truncarDescripcion(servicio.descripcion) }}</p>
            <a :href="servicio.enlace" class="enlace__servicio" target="_blank" rel="noopener noreferrer">Ver Más</a>
            </div>
        </div>

        <button class="nav-button right" @click="scrollRight('slider')">→</button>
        </div>
    </div>

    <div class="contenedor__servicios">
        <h3 class="titulo__contenedor__servicios">Relevantes</h3>

        <div class="slider-container">
        <button class="nav-button left" @click="scrollLeft('slider1')">←</button>

        <div class="slider" ref="slider1">
            <div class="Servicio" v-for="(servicio, index) in ServiciosSlider1" :key="'slider1-' + index">
            <img class="img__servicio" :src="servicio.imagen" :alt="servicio.titulo" />
            <h4 class="titulo__servicio">{{ servicio.titulo }}</h4>
            <p class="descripcion__servicio">{{ truncarDescripcion(servicio.descripcion) }}</p>
            <a :href="servicio.enlace" class="enlace__servicio" target="_blank" rel="noopener noreferrer">Ver Más</a>
            </div>
        </div>

        <button class="nav-button right" @click="scrollRight('slider1')">→</button>
        </div>
    </div>

    <div class="contenedor__servicios">
        <h3 class="titulo__contenedor__servicios">Recomendaciones</h3>

        <div class="slider-container">
        <button class="nav-button left" @click="scrollLeft('slider2')">←</button>

        <div class="slider" ref="slider2">
            <div class="Servicio" v-for="(servicio, index) in ServiciosSlider2" :key="'slider2-' + index">
            <img class="img__servicio" :src="servicio.imagen" :alt="servicio.titulo" />
            <h4 class="titulo__servicio">{{ servicio.titulo }}</h4>
            <p class="descripcion__servicio">{{ truncarDescripcion(servicio.descripcion) }}</p>
            <a :href="servicio.enlace" class="enlace__servicio" target="_blank" rel="noopener noreferrer">Ver Más</a>
            </div>
        </div>

        <button class="nav-button right" @click="scrollRight('slider2')">→</button>
        </div>
    </div>

</template>

<script>
    export default {
    data() {
        return {
        ServiciosSlider0: [
            {
            titulo: "Ansiedad",
            descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
            imagen: "https://www.unicef.org/elsalvador/sites/unicef.org.elsalvador/files/styles/hero_extended/public/adapts-07.png.webp?itok=ouOOJMKM",
            enlace: "https://www.binasss.sa.cr/bibliotecas/bhp/cupula/v35n1/art02.pdf"
            },
            {
            titulo: "Estrés",
            descripcion: "El estrés puede surgir en respuesta a demandas externas e internas, afectando tanto la salud mental como física si se vuelve crónico.",
            imagen: "https://impulso06.com/wp-content/uploads/2023/02/Como-manejar-el-estres-en-el-lugar-de-trabajo-estrategias-efectivas.png",
            enlace: "https://www.uma.es/media/files/tallerestr%C3%A9s.pdf"
            },
            {
            titulo: "Autoestima",
            descripcion: "La autoestima influye en la forma en que nos percibimos y enfrentamos los desafíos, afectando nuestras decisiones y relaciones personales.",
            imagen: "https://imgproxy.domestika.org/unsafe/w:610/dpr:2/plain/src://content-items/009/316/935/12-original.jpeg?1633600206",
            enlace: "http://www.dcne.ugto.mx/respaldo1/Contenido/MaterialDidactico/amezquita/Lecturas/Autoestima.pdf"
            }
        ],
        ServiciosSlider1: [
            {
            titulo: "Depresión",
            descripcion: "Trastorno del estado de ánimo que provoca sentimientos persistentes de tristeza y pérdida de interés, afectando la vida diaria.",
            imagen: "https://imgproxy.domestika.org/unsafe/w:610/dpr:2/plain/src://content-items/009/316/912/06-original.jpeg?1633599942",
            enlace: "https://consaludmental.org/publicaciones/DvdDepresion.pdf"
            },
            {
            titulo: "Terapia Familiar",
            descripcion: "Proceso terapéutico diseñado para mejorar la comunicación y resolver conflictos entre miembros de una familia.",
            imagen: "https://media.istockphoto.com/id/1192160507/es/vector/familia-con-adolescente-en-el-cargo-de-psic%C3%B3logo-ilustraci%C3%B3n-vectorial-psicoterapia-concepto.jpg?s=612x612&w=0&k=20&c=WNZlkb9QjIhHtra7bVslJWEbV5izvQGVnovchCaGsio=",
            enlace: "https://www.redalyc.org/pdf/5605/560558782003.pdf"
            },
            {
            titulo: "Acompañamiento Emocional",
            descripcion: "Apoyo profesional para gestionar emociones, superar duelos, pérdidas, rupturas y otros momentos difíciles.",
            imagen: "https://soulreconnect.org/wp-content/uploads/2022/05/acompan%CC%83amiento-emocional-de-empleados.jpg",
            enlace: "https://www.arlsura.com/demos/salud-mental/files/manual_acompanamiento_emocional.pdf"
            }
        ],

        ServiciosSlider2: [
            {
            titulo: "Test vocacional ",
            descripcion: "Su objetivo es orientar a los individuos en la elección de una carrera o campo de estudio que se alinee con sus características personales. Estos tests suelen incluir preguntas sobre actividades que disfrutan, habilidades que poseen y valores laborales, proporcionando así una guía sobre posibles trayectorias profesionales.",
            imagen: "https://psicologiablu.es/wp-content/uploads/2022/07/depresion-comun-denominador-y-como-podemos-ayudarte.jpg",
            enlace: "https://www.perfilanalizado.com/career/quiz"
            },
            
        ]
        
        };
        
    },
    methods: {
        truncarDescripcion(texto) {
        const maxLength = 160;
        return texto.length > maxLength ? texto.substring(0, maxLength - 3) + "..." : texto;
        },
        scrollLeft(refName) {
        this.$refs[refName].scrollBy({ left: -300, behavior: "smooth" });
        },
        scrollRight(refName) {
        this.$refs[refName].scrollBy({ left: 300, behavior: "smooth" });
        }
    }
    };
</script>

<style scoped>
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
</style>
