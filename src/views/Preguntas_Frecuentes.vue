<template>
    <section class="faq-container">
        <h1 class="faq-title">Preguntas Frecuentes</h1>
        <div v-for="(item, index) in faqs" :key="index" class="faq-item">
        <button class="faq-question" @click="toggle(index)">
            {{ item.question }}
            <span class="arrow" :class="{ open: item.open }">&#9662;</span>
        </button>
        <div v-if="item.open" class="faq-answer">
            <p>{{ item.answer }}</p>
        </div>
        </div>
    </section>
</template>

<script setup>
    import { reactive } from 'vue'

    const faqs = reactive([
    {
        question: '¿Cómo puedo agendar una cita?',
        answer: 'Puede agendar su cita seleccionando "Agenda tu Cita" en la página principal, eligiendo la fecha y hora disponibles, y completando sus datos de contacto.',
        open: false
    },
    {
        question: '¿Cómo garantiza la confidencialidad de mis datos?',
        answer: 'Su información está protegida bajo nuestras Políticas de Privacidad y Aviso de Confidencialidad, cumpliendo con la Ley 1581 de 2012 y Decreto 1377 de 2013. Solo el equipo autorizado tiene acceso a sus datos.',
        open: false
    },
    {
        question: '¿Ofrecen terapia en línea?',
        answer: 'Sí, contamos con sesiones a través de plataformas digitales. Al agendar, seleccione la opción de "Teleterapia" y recibirá un enlace seguro para la sesión.',
        open: false
    },
    {
        question: '¿Cuál es el costo y cómo puedo pagar?',
        answer: 'Nuestros honorarios varían según la modalidad (presencial o virtual). Puede consultar tarifas actualizadas al agendar y realizar el pago en línea mediante tarjeta o transferencia.',
        open: false
    },
    {
        question: '¿Cómo puedo cancelar o reprogramar una cita?',
        answer: 'Para cancelar o reprogramar, ingrese al enlace de confirmación recibido por correo o contáctenos con al menos 24 horas de anticipación.',
        open: false
    },
    {
        question: '¿Qué requisitos necesito para mi primera sesión?',
        answer: 'Solo debe proporcionar sus datos personales básicos y tener acceso a una conexión estable si es virtual. No se requiere enviar documentación previa.',
        open: false
    }
    ])

    function toggle(index) {
    faqs[index].open = !faqs[index].open
    }
</script>

<style scoped>
    .faq-container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 2rem;
    background-color: #f9fafb;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    .faq-title {
    text-align: center;
    font-size: 2.5rem;
    color: #004c77;
    margin-bottom: 1.5rem;
    }
    .faq-item + .faq-item {
    margin-top: 1rem;
    }
    .faq-question {
    width: 100%;
    background: #fff;
    border: none;
    padding: 1rem;
    text-align: left;
    font-size: 1.1rem;
    font-weight: bold;
    color: #0A2E66;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    }
    .faq-question:hover {
    background-color: #e6f0fa;
    }
    .arrow {
    transition: transform 0.3s ease;
    }
    .arrow.open {
    transform: rotate(180deg);
    }
    .faq-answer {
    background: #fff;
    margin-top: 0.5rem;
    padding: 1rem;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    }
    .faq-answer p {
    margin: 0;
    color: #333;
    line-height: 1.5;
    }
</style>
