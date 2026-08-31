<template>
  <div class="contenedor__servicios">
    <h2 class="titulo__contenedor__servicios">Artículos</h2>
    <h3 class="titulo__contenedor__servicios subtitulo">Servicios individuales y familiares</h3>

    <div class="slider-container">
      <button class="nav-button left" @click="scrollLeft">&#8592;</button>

      <div class="slider" ref="slider">
        <div class="Servicio" v-for="(servicio, index) in servicios" :key="index">
          <img
            class="img__servicio"
            :src="servicio.imagen"
            :alt="servicio.titulo"
          />
          <h4 class="titulo__servicio">{{ servicio.titulo }}</h4>
          <p class="descripcion__servicio">{{ truncarDescripcion(servicio.descripcion) }}</p>
          <a :href="servicio.enlace" class="enlace__servicio" target="_blank" rel="noopener noreferrer">Ver Más</a>
          
        </div>
      </div>

      <button class="nav-button right" @click="scrollRight">&#8594;</button>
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
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes. Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Depresión",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://psicologiablu.es/wp-content/uploads/2022/07/depresion-comun-denominador-y-como-podemos-ayudarte.jpg",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Estrés",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://www.psicologos.com.co/site/article/55748/49718/woman-1733891-1920_ai1.jpg",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Duelos",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://www.juliapascual.com/wp-content/uploads/que-es-el-duelo-psicologia.jpg",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Autoestima",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://img.freepik.com/vector-gratis/alta-autoestima-mujer-espejo_23-2148731985.jpg?w=360",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Terapia de pareja",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Terapia familiar",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Psicoterapia infantil y adolescente",
                descripcion: "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Evaluaciones psicológicas",
                descripcion: "Pruebas de inteligencia, personalidad, aptitudes, etc.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Orientación vocacional y profesional",
                descripcion: "Pruebas de inteligencia, personalidad, aptitudes, etc.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            },
            {
                titulo: "Psicología organizacional",
                descripcion: "Pruebas de inteligencia, personalidad, aptitudes, etc.",
                imagen: "https://lauranebredapsicologia.com/wp-content/uploads/2024/06/estres-ansiedad-RkzTNxXfhoFs4Qx8nCw8yXI-1200x840@abc.webp",
                enlace: "https://www.google.com/?hl=es"
            }
        ]
    };
  },
  
  methods: {

    truncarDescripcion(texto) {
        const maxLength = 160;
        return texto.length > maxLength
        ? texto.substring(0, maxLength - 3) + "..."
        : texto;
    },

    scrollLeft() {
      this.$refs.slider.scrollBy({
        left: -320,
        behavior: 'smooth'
      });
    },
    scrollRight() {
      this.$refs.slider.scrollBy({
        left: 320,
        behavior: 'smooth'
      });
    },
    irAInicioSesion() {
      this.$router.push({ name: 'Iniciar_Sesion' });
    }
  }
};
</script>