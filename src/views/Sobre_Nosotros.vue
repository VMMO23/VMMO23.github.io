<template>
  <section class="sobre_nosotros">
    <h2 class="sobre_nosotros_titulo">Sobre Nosotros</h2>

    <p>
      El Consultorio Psicológico es un Centro de Proyección social y escenario de prácticas, de carácter académico, habilitado ante las correspondientes autoridades de salud departamental, como objeto social diferente, que se encuentra adscrito a la Facultad de Psicología y Ciencias Sociales de la Universidad Católica Luis Amigó, el cual tiene como razón de ser, la formación de estudiantes de pregrado y posgrado a través de la prestación de servicios en áreas sociales y de salud desde el modelo docencia – servicio, a la población interna y externa.
    </p>

    <div class="slider-container">
      <button class="nav-button left" @click="scrollLeft('slider')">&#8592;</button>

      <div class="slider" ref="slider">
        <div
          class="Servicio"
          v-for="(servicio, index) in servicios"
          :key="index"
        >
          <img
            class="img__servicio"
            :src="servicio.img"
            :alt="servicio.titulo"
          />
          <h4 class="titulo__servicio">{{ servicio.titulo }}</h4>
          <p class="descripcion__servicio">{{ servicio.descripcion }}</p>
        </div>
      </div>

      <button class="nav-button right" @click="scrollRight('slider')">&#8594;</button>
    </div>

    <div class="enlace">
      <a class="enlace__SobreNosotros" href="https://www.funlam.edu.co/modules/consultoriopsicologico/" target="_blank">Conoce más sobre el consultorio</a>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      servicios: [
        {
          titulo: "Psicologa",
          descripcion:
            "Emoción natural que puede manifestarse como preocupación, nerviosismo o miedo, especialmente ante situaciones percibidas como amenazantes.",
          img: "https://global.tiffin.edu/img/article/perfil-de-un-psicologo.webp"
        },
        {
          titulo: "Administrador",
          descripcion:
            "Administrador del consultorio de Psicología de la Universidad Cátolica Luis Amigó, especialista en gestión financiera y recursos humanos.",
          img: "https://www.tuproyectodevida.pe/wp-content/uploads/2020/08/%C2%BFCu%C3%A1l-es-el-campo-laboral-de-un-administrador-1200x628.jpg"
        }
        // Puedes agregar más aquí
      ]
    };
  },
  methods: {
    scrollLeft(refName) {
      const slider = this.$refs[refName];
      if (slider) slider.scrollLeft -= 320;
    },
    scrollRight(refName) {
      const slider = this.$refs[refName];
      if (slider) slider.scrollLeft += 320;
    }
  }
};
</script>

<style>

.sobre_nosotros {
  max-width: 800px;
  margin: 30px auto;
  padding: 2rem;
  background-color: #f4f8fb;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

.sobre_nosotros_titulo {
  text-align: center;
  font-size: 2.5rem;
  color: #004c77;
  margin-bottom: 2rem;
}

.enlace__SobreNosotros {
  display: inline-block;       /* Para que el margin:auto funcione */
  margin: 2rem auto 0;         /* 2rem arriba, auto a los lados, 0 abajo */
  text-align: center;          /* Por si quieres centrar el texto interno */
  font-weight: bold;
  color: #0A2E66;              /* Mismo azul oscuro profesional */
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  background-color: #e6f0fa;
  border-radius: 6px;
  transition: background-color 0.3s;
}

.enlace{
  text-align: center;
}

.enlace__SobreNosotros:hover {
  background-color: #d2e4f2;
}

</style>