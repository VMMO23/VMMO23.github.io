<template>
  <div class="app-content">
    <div class="usuario-inicio">
      <UsuarioNavbar />

      <section class="seccion-usuario welcome">
        <h1 class="titulo-principal">¡Has iniciado sesión!</h1>
        <p class="parrafo-usuario-inicio">
          Bienvenido al Consultorio de Psicología de la<br />
          <strong>Universidad Católica Luis Amigó</strong>.<br />
          Estamos aquí para acompañarte y brindarte el mejor apoyo.
        </p>
      </section>

      <section class="seccion-usuario info">
        <h2 class="subtitulo-usuario-inicio">¿Qué quieres hacer hoy?</h2>
        <ul class="lista-opciones-usuario">
          <li class="item-opcion-usuario">
            <i class="fas fa-calendar-plus icono-opcion"></i> Agendar una nueva cita
          </li>
          <li class="item-opcion-usuario">
            <i class="fas fa-calendar-alt icono-opcion"></i> Ver tus próximas consultas
          </li>
          <li class="item-opcion-usuario">
            <i class="fas fa-book-open icono-opcion"></i> Consultar materiales y artículos
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script>
  import UsuarioNavbar from '@/components/UsuarioNavbar.vue'

  export default {
    name: 'UsuarioInicio',
    components: { UsuarioNavbar }
  }
  </script>

  <style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

  /* Contenedor general */
  .usuario-inicio {
    font-family: 'Poppins', sans-serif;
    background-color: #fefefe;
    padding: 2rem;
  }

  /* Contenedor de cada sección */
  .seccion-usuario {
    max-width: 800px;
    margin: 0 auto 2rem;
    padding: 2rem;
    background-color: #ffffff;
    border-radius: 20px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
  }

  /* Títulos */
  .titulo-principal {
    font-size: 2.2rem;
    color: #2c7a9e;
    margin-bottom: 0.8rem;
    text-align: center;
  }

  .subtitulo-usuario-inicio {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #2c7a9e;
    text-align: center;
  }

  /* Párrafos */
  .parrafo-usuario-inicio {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #555;
    text-align: center;
  }

  /* Lista de opciones */
  .lista-opciones-usuario {
    list-style: none;
    padding: 0;
  }

  .item-opcion-usuario {
    background-color: #fff;
    padding: 0.8rem 1rem;
    margin-bottom: 0.8rem;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    transition: background-color 0.3s ease;
    cursor: pointer;
  }

  .item-opcion-usuario:hover {
    background-color: #eaf6fc;
  }

  .icono-opcion {
    color: #2c7a9e;
    font-size: 1.2rem;
  }

  .lista-opciones-usuario {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: wrap; /* 🆕 permite que se acomoden en varias líneas */
    gap: 1rem;        /* 🆕 espacio entre ítems */
    justify-content: center; /* 🆕 centrado opcional */
  }

  .item-opcion-usuario {
    flex: 1 1 200px; /* 🆕 cada ítem ocupa al menos 200px y se ajusta */
    max-width: 100%; /* 🆕 evita que se pase del ancho del contenedor */
    background-color: #fff;
    padding: 0.8rem 1rem;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    transition: background-color 0.3s ease;
    cursor: pointer;
    text-align: center;
    justify-content: center;
  }
  .lista-opciones-usuario {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    width: 100%;
    box-sizing: border-box;
  }

  .item-opcion-usuario {
    background-color: #fff;
    padding: 0.8rem 1rem;
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    transition: background-color 0.3s ease;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1 1 200px; /* ✅ flexible pero con tamaño base mínimo */
    max-width: 300px; /* ✅ no se alarga indefinidamente */
    min-width: 180px;
    text-align: center;
    white-space: normal; /* ✅ permite saltos de línea */
    word-break: break-word; /* ✅ rompe palabras largas si es necesario */
  }

  .app-content {
    margin-left: 300px;  /* deja espacio para la navbar */
    padding: 2rem;       /* un poco de acolchonado */
  }
</style>
