<template>
    <footer class="footer">
        <div class="footer-content">
        <div class="footer-logo">
            <img src="../../public/img/logo_segundario.png" alt="Logo Luis Amigó" />
        </div>
        <div class="footer-info">
            <h3>Consultorio de Psicología Luis Amigó</h3>
            <p class="lema">"Ayudarte a alcanzar tu bienestar emocional y mental es nuestra meta."</p>
            <p><i class="fas fa-map-marker-alt"></i> Apartadó, Barrio la Navarra, Cra. 98 # 74-27</p>
            <p><i class="fas fa-phone-alt"></i> 3117725325 - 3106671233</p>
            <p><i class="fas fa-envelope"></i> ap_psicologia@amigo.edu.co</p>
            <p><i class="fas fa-clock"></i> Horario de atención:<br/>
            Lunes a Viernes 8:00 a.m. a 5:00 p.m.<br/>
            Sábado 9:00 a.m. a 3:00 p.m.
            </p>
        </div>
        </div>
        <div class="footer-bottom">
        © 2025 Consultorio de Psicología Luis Amigó sede Apartadó. Todos los derechos reservados.
        </div>
    </footer>
</template>

<style scoped>
    .footer {
    background-color: #007b99;
    color: #fff;
    padding: 2rem 1rem;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    text-align: center;
    }
    .footer-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    }
    .footer-logo img {
    width: 320px;
    margin-bottom: 1rem;
    }
    .footer-info {
    max-width: 600px;
    }
    .footer-info h3 {
    color: #ffffff;
    margin-bottom: 0.5rem;
    }
    .footer-info .lema {
    font-style: italic;
    color: #ffffff;
    margin-bottom: 1rem;
    }
    .footer-bottom {
    text-align: center;
    margin-top: 2rem;
    border-top: 1px solid #fff;
    padding-top: 1rem;
    font-size: 0.9rem;
    color: #ffffff;
    }
</style>

