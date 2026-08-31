<template>
    <form @submit.prevent="iniciarSesion" class="login-form">
        <h2>Iniciar Sesión</h2>

        <!-- Tipo de documento -->
        <div class="form-group">
        <label for="tipo_documento">Tipo de documento:</label>
        <select
            id="tipo_documento"
            v-model.number="form.FKID_tipo_documento"
            :class="{ 'is-invalid': errors.FKID_tipo_documento }"
        >
            <option :value="0">Seleccione</option>
            <option
            v-for="d in tiposDocumento"
            :key="d.id_t_documento"
            :value="d.id_t_documento"
            >
            {{ d.descripcion_documento }}
            </option>
        </select>
        <small v-if="errors.FKID_tipo_documento" class="invalid-feedback">
            {{ errors.FKID_tipo_documento }}
        </small>
        </div>

        <!-- Número de documento -->
        <div class="form-group">
        <label for="numero_documento">Número del documento:</label>
        <input
            id="numero_documento"
            type="text"
            v-model.trim="form.PKID_Persona"
            :class="{ 'is-invalid': errors.PKID_Persona }"
        />
        <small v-if="errors.PKID_Persona" class="invalid-feedback">
            {{ errors.PKID_Persona }}
        </small>
        </div>

        <!-- Contraseña -->
        <div class="form-group">
        <label for="password">Contraseña:</label>
        <input
            id="password"
            type="password"
            v-model.trim="form.Contrasena"
            :class="{ 'is-invalid': errors.Contrasena }"
        />
        <small v-if="errors.Contrasena" class="invalid-feedback">
            {{ errors.Contrasena }}
        </small>
        </div>

        <!-- Botón -->
        <button type="submit">Iniciar Sesión</button>

        <!-- Enlaces -->
        <div class="form-links">
        <router-link
            :to="{
                path: '/olvidarcontrasena',
                query: {
                tipo: form.FKID_tipo_documento,
                numero: form.PKID_Persona
                }
            }"
            class="form-link"
            >
            ¿Olvidaste tu contraseña?
        </router-link>
        <router-link to="/Registrar" class="form-link">
            Registrarme
        </router-link>
        </div>
    </form>
</template>

<script>
    import axios from 'axios'
    import Swal from 'sweetalert2'

    export default {
    data() {
        return {
        form: {
            FKID_tipo_documento: 0,
            PKID_Persona:        '',
            Contrasena:          ''
        },
        errors: {},
        tiposDocumento: []
        }
    },
    mounted() {
        this.obtenerTiposDocumento()
    },
    methods: {
        async obtenerTiposDocumento() {
        try {
            // Coincide con router.get('/tipo-documento', ...) en catalogos.routes.js
            const res = await axios.get('http://localhost:3001/api/catalogos/tipo-documento')
            this.tiposDocumento = res.data
        } catch (err) {
            console.error('Error al obtener tipos de documento:', err)
            Swal.fire('Error', 'No se pudieron cargar los tipos de documento', 'error')
        }
        },
        async iniciarSesion() {
        // Validaciones básicas (opcional)
        this.errors = {}
        if (this.form.FKID_tipo_documento === 0) {
            this.errors.FKID_tipo_documento = 'Debes seleccionar un tipo de documento'
        }
        if (!this.form.PKID_Persona) {
            this.errors.PKID_Persona = 'El número de documento es obligatorio'
        }
        if (!this.form.Contrasena) {
            this.errors.Contrasena = 'La contraseña es obligatoria'
        }
        if (Object.keys(this.errors).length) return

        try {
            const res = await axios.post('http://localhost:3001/api/auth/login', {
            PKID_Persona:        this.form.PKID_Persona,
            FKID_tipo_documento: this.form.FKID_tipo_documento,
            Contrasena:          this.form.Contrasena
            })

            const { token } = res.data
            if (token) {
            localStorage.setItem('token', token)
            Swal.fire('¡Éxito!', 'Has iniciado sesión correctamente.', 'success')
            this.$router.push('/usuario_inicio')
            } else {
            Swal.fire('Error', 'No se recibió token de autenticación.', 'error')
            }
        } catch (err) {
            console.error('Error al iniciar sesión:', err.response || err)
            Swal.fire('Error', 'Credenciales incorrectas o servidor no disponible.', 'error')
        }
        },
        verificarDatos() {
        Swal.fire('Aviso', 'Función de recuperación aún no implementada.', 'info')
        }
    }
    }
</script>

<style scoped>
    .login-form {
    max-width: 400px;
    margin: auto;
    margin-top: 40px;
    margin-bottom: 60px;
    }
    .form-group { margin-bottom: 1rem; }
    .is-invalid { border-color: #e74c3c; }
    .invalid-feedback {
    color: #e74c3c;
    font-size: 0.875rem;
    }
    button {
    background-color: #34718a;
    color: white;
    padding: 0.5rem 1rem;
    border: none;
    cursor: pointer;
    font-weight: bold;
    }
    button:hover {
    background-color: #2d5e72;
    }
    .form-links {
    margin-top: 1rem;
    text-align: center;
    }
    .form-link {
    display: block;
    margin: 0.25rem 0;
    color: #2980b9;
    text-decoration: none;
    }
    .form-link:hover {
    text-decoration: underline;
    }
</style>