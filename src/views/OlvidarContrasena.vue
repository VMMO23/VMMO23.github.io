<template>
    <form @submit.prevent="iniciarSesion">
        <div class="form-group">
            <h2>Recuperar contraseña</h2>
            <p>Se enviará un enlace de recuperación al correo registrado.</p>

            <p><strong>Tipo de documento:</strong> {{ tipo }}</p>
            <p><strong>Número de documento:</strong> {{ numero }}</p>

            <button @click="enviarCorreo">Enviar correo de recuperación</button>
        </div>
    </form>
</template>

<script>
    import axios from 'axios';
    import Swal from 'sweetalert2';

    export default {
    data() {
        return {
        tipo: null,
        numero: ''
        };
    },
    mounted() {
        // Capturamos los parámetros de la URL
        this.tipo = this.$route.query.tipo;
        this.numero = this.$route.query.numero;
    },
    methods: {
    async enviarCorreo() {
        try {
        const res = await axios.post('http://localhost:3001/api/recuperar/recuperar-contrasena', {
            tipo: this.tipo,
            numero: this.numero
        });

        if (res.data.success) {
            Swal.fire({
            icon: 'success',
            title: 'Correo enviado',
            text: 'Revisa tu correo para continuar con la recuperación.'
            });
        } else {
            Swal.fire({
            icon: 'error',
            title: 'Usuario no encontrado',
            text: res.data.message || 'No se encontró ningún usuario con esos datos.'
            });
        }
        } catch (error) {
        console.error('Error al enviar el correo:', error);
        Swal.fire({
            icon: 'error',
            title: 'Error del servidor',
            text: 'No se pudo enviar el correo. Intenta más tarde.'
        });
        }
    }
    }
    };
</script>

<style scoped>
    .recover-form {
    max-width: 400px;
    margin: auto;
    text-align: center;
    }

    button {
    padding: 0.5rem 1rem;
    margin-top: 1rem;
    cursor: pointer;
    }
</style>