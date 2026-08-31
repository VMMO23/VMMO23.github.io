<script>
import GoogleMap from '@/components/GoogleMap.vue'; // Asegúrate de ajustar la ruta

export default {
  components: {
    GoogleMap
  }
};
</script>

<template>
    <div class="contenedor__contacto">
        <h1 class="titulo__contacto">Contáctanos</h1>

        <div class="contenedor__informacioncontacto">
            <div class="division__contacto">
                <img class="img_contacto" src="../../public/img/gmail.png" alt="">
                <p><strong>Correo Sede Apartadó:</strong> apartado@amigo.edu.co</p>
            </div>

            <div class="division__contacto">
                <img class="img_contacto" src="../../public/img/gmail.png" alt="">
                <p><strong>Correo Consultorio Psicológico:</strong> ap_psicologia@amigo.edu.co</p>
            </div>
            
            <div class="division__contacto">
                <img class="img_contacto" src="../../public/img/whatsapp.png" alt="">
                <p><strong>Línea 1:</strong> 3117725325</p>
            </div>

            <div class="division__contacto">
                <img class="img_contacto" src="../../public/img/whatsapp.png" alt="">
                <p><strong>Línea 2:</strong> 3106671233</p>
            </div>

            <div class="division__contacto">
                <img class="img_contacto" src="../../public/img/ubicacion.png" alt="">
                <p><strong>Dirección:</strong> Apartadó, Barrio la Navarra, Cra. 98 # 74-27</p>
                <GoogleMap />
            </div>

            <div class="division__contacto horario">
                <img class="img_contacto" src="../../public/img/horario.png" alt="">
                <div class="horario-texto">
                  <p><strong>Horario de atención:</strong></p><br>
                  <p>Lunes a Viernes</p>
                  <p>8:00 a.m. a 5:00 p.m.</p>
                  <p>Sábado</p>
                  <p>9:00 a.m. a 3:00 p.m.</p>
                </div>
            </div>

        <!-- Enlaces a otras secciones -->
        <router-link to="/Politica_Privacidad" class="link-accion">Política de privacidad / Aviso de confidencialidad</router-link>
        <router-link to="/Preguntas_Frecuentes" class="link-accion">Preguntas frecuentes</router-link>
        <a class="link-accion" href="https://www.facebook.com/ucatolicaluisamigoapartado/?locale=es_LA" target="_blank" rel="noopener noreferrer">Facebook universitario</a>
        <a class="link-accion" href="https://wa.me/573102120858" target="_blank" rel="noopener noreferrer">Iniciemos una conversación</a>
        </div>
    </div>
</template>

<style>
  .contenedor__contacto {
    max-width: 800px;
    margin: 30px auto;
    padding: 2rem;
    background-color: #f4f8fb;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #333;
  }

  .titulo__contacto {
    text-align: center;
    font-size: 2.5rem;
    color: #004c77;
    margin-bottom: 2rem;
  }

  .contenedor__informacioncontacto {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .division__contacto {
    display: flex;
    align-items: flex-start;
    background-color: #ffffff;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease;
  }

  .division__contacto:hover {
    transform: translateY(-3px);
  }

  .img_contacto {
    width: 40px;
    height: 40px;
    margin-right: 1rem;
    margin-top: 4px;
  }

  .division__contacto p {
    font-size: 1.1rem;
    color: #222;
    margin: 0;
  }

  /* Horario en vertical */
  .horario {
    flex-direction: row;
    text-align: center;
  }
  .horario-texto {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    text-align: center;
    margin: auto;
  }

  /* Estilo para enlaces internos tipo botón agradable */
  .link-accion {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    margin: 1rem auto 0;
    background-color: #0A2E66;
    color: #fff;
    border: 2px solid transparent;
    border-radius: 6px;
    text-decoration: none;
    text-align: center;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  .link-accion:hover {
    background-color: #214f99;
    color: #fff;
  }

</style>
