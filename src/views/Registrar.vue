<template>
  <form @submit.prevent="registrar">
    <h2>Formulario de Registro</h2>

    <div class="form-group">
      <label for="nombres">Nombres:</label>
      <input
        type="text"
        id="nombres"
        v-model="form.Nombres"
      >
      <p v-if="errors.Nombres" class="error-message">{{ errors.Nombres }}</p>
    </div>

    <div class="form-group">
      <label for="apellidos">Apellidos:</label>
      <input
        type="text"
        id="apellidos"
        v-model="form.Apellidos"
      >
      <p v-if="errors.Apellidos" class="error-message">{{ errors.Apellidos }}</p>
    </div>

    <div class="form-group">
      <label for="tipo_documento">Tipo de documento:</label>
      <select v-model.number="form.FKID_tipo_documento">
        <option :value="0">Seleccione</option>
        <option
          v-for="d in tiposDocumento"
          :key="d.id_t_documento"
          :value="d.id_t_documento"
        >
          {{ d.descripcion_documento }}
        </option>
      </select>
      <p v-if="errors.FKID_tipo_documento" class="error-message">{{ errors.FKID_tipo_documento }}</p>
    </div>

    <div class="form-group">
      <label for="numero_documento">Número del documento:</label>
      <input
        type="text"
        id="numero_documento"
        v-model="form.PKID_Persona"
      >
      <p v-if="errors.PKID_Persona" class="error-message">{{ errors.PKID_Persona }}</p>
    </div>

    <div class="form-group">
      <label for="fecha_nacimiento">Fecha de nacimiento:</label>
      <input
        type="date"
        id="fecha_nacimiento"
        v-model="form.fecha_nacimiento"
      >
      <p v-if="errors.fecha_nacimiento" class="error-message">{{ errors.fecha_nacimiento }}</p>
    </div>

    <div class="form-group">
      <label for="sexo">Sexo:</label>
      <select v-model.number="form.FKID_Sexo">
        <option :value="0">Seleccione</option>
        <option
          v-for="s in sexos"
          :key="s.id_sexo"
          :value="s.id_sexo"
        >
          {{ s.descripcion_sexo }}
        </option>
      </select>
      <p v-if="errors.FKID_Sexo" class="error-message">{{ errors.FKID_Sexo }}</p>
    </div>

    <div class="form-group">
      <label for="correo">Correo electrónico:</label>
      <input
        type="email"
        id="correo"
        v-model="form.Correo"
      >
      <p v-if="errors.Correo" class="error-message">{{ errors.Correo }}</p>
    </div>

    <div class="form-group">
      <label for="telefono">Teléfono:</label>
      <input
        type="tel"
        id="telefono"
        v-model="form.Telefono"
      >
      <p v-if="errors.Telefono" class="error-message">{{ errors.Telefono }}</p>
    </div>

    <div class="form-group">
      <label for="direccion">Dirección:</label>
      <input
        type="text"
        id="direccion"
        v-model="form.Direccion"
      >
      <p v-if="errors.Direccion" class="error-message">{{ errors.Direccion}}</p>
    </div>

    <div class="form-group">
      <label for="password">Contraseña:</label>
      <input
        type="password"
        id="password"
        v-model="form.Contrasena"
        @focus="showCriteria = true"
        @blur="!form.Contrasena && (showCriteria = false)"
        @input="validatePassword()"
      >
      <p v-if="errors.Contrasena" class="error-message">{{ errors.Contrasena }}</p>
    </div>

    <div v-if="showCriteria" id="password-criteria" class="criteria">
      <ul class="criteria-list">
        <li :class="{ valid: criteria.length, invalid: !criteria.length }">
          {{ criteria.length ? '✔️' : '❌' }} Entre 8 y 20 caracteres
        </li>
        <li :class="{ valid: criteria.uppercase, invalid: !criteria.uppercase }">
          {{ criteria.uppercase ? '✔️' : '❌' }} Al menos una mayúscula
        </li>
        <li :class="{ valid: criteria.numbers, invalid: !criteria.numbers }">
          {{ criteria.numbers ? '✔️' : '❌' }} Al menos dos números
        </li>
      </ul>
    </div>

    <div class="form-group">
      <label for="confirmPassword">Confirmar contraseña:</label>
      <input
        type="password"
        id="confirmPassword"
        v-model="confirmPassword"
      />
      <p v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</p>
      <p v-if="confirmPassword && !passwordsMatch" class="error-message">
        Las contraseñas son diferentes.
      </p>
    </div>

    <div class="form-group terminos-linea">
      <label class="checkbox-container">
        <input type="checkbox" v-model="aceptaTerminos" />
        <span>
          Acepto los <a href="/terminos" target="_blank">términos y condiciones</a>
        </span>
      </label>
      <p v-if="errors.aceptaTerminos" class="error-message">{{ errors.aceptaTerminos }}</p>
    </div>

    <button type="submit">
      Registrarse
    </button>
  </form>
</template>

<script>
import axios from 'axios';
import Swal from 'sweetalert2';

export default {
  data() {
    return {
      tiposDocumento: [],
      sexos: [],
      form: {
        PKID_Persona: '',
        Nombres: '',
        Apellidos: '',
        FKID_tipo_documento: 0,
        fecha_nacimiento: '',
        FKID_Sexo: 0,
        Telefono: '',
        Direccion: '',
        Correo: '',
        Contrasena: ''
      },
      errors: {
        PKID_Persona: '',
        Nombres: '',
        Apellidos: '',
        FKID_tipo_documento: 0,
        fecha_nacimiento: '',
        FKID_Sexo: 0,
        Correo: '',
        Contrasena: '',
        confirmPassword: '',
        aceptaTerminos: ''
      },
      confirmPassword: '',
      aceptaTerminos: false,
      showCriteria: false,
      criteria: {
        length: false,
        uppercase: false,
        numbers: false
      }
    };
  },
  computed: {
    passwordsMatch() {
      return this.form.Contrasena === this.confirmPassword;
    },
    passwordValid() {
      return this.criteria.length && this.criteria.uppercase && this.criteria.numbers;
    },
    canSubmit() {
      // Sólo deshabilita el envío si la contraseña no es válida
      // o no coinciden las confirmaciones, o no acepta términos.
      return this.passwordValid && this.passwordsMatch && this.aceptaTerminos;
    }
  },
  async mounted() {
    // Traer catálogos igual que en iniciar sesión
    try {
      const [docRes, sexoRes] = await Promise.all([
        axios.get('http://localhost:3001/api/catalogos/tipo-documento'),
        axios.get('http://localhost:3001/api/catalogos/sexos')
      ])
      this.tiposDocumento = docRes.data
      this.sexos = sexoRes.data
    } catch (err) {
      console.error('Error al cargar catálogos:', err)
      Swal.fire('Error', 'No se pudieron cargar los datos de registro', 'error')
    }
  },
  methods: {
    validatePassword() {
      const pwd = this.form.Contrasena;
      this.criteria.length = pwd.length >= 8 && pwd.length <= 20;
      this.criteria.uppercase = /[A-Z]/.test(pwd);
      this.criteria.numbers = (pwd.match(/\d/g) || []).length >= 2;
    },

    validateForm() {
      // resetea mensajes
      Object.keys(this.errors).forEach(k => this.errors[k] = '');

      // Nombres y Apellidos no vacíos
      if (!this.form.Nombres.trim()) {
        this.errors.Nombres = 'Debes ingresar tus nombres.';
      }
      if (!this.form.Apellidos.trim()) {
        this.errors.Apellidos = 'Debes ingresar tus apellidos.';
      }

      // Tipo de documento distinto de 0
      if (this.form.FKID_tipo_documento === 0) {
        this.errors.FKID_tipo_documento = 'Selecciona un tipo de documento.';
      }

      // Número de documento
      if (!this.form.PKID_Persona.trim()) {
        this.errors.PKID_Persona = 'Ingresa tu número de documento.';
      }

      // Fecha de nacimiento
      if (!this.form.fecha_nacimiento) {
        this.errors.fecha_nacimiento = 'Selecciona tu fecha de nacimiento.';
      }

      // Teléfono
      if (!this.form.Telefono) {
        this.errors.Telefono = 'Ingresa tu número telefonico.';
      }

      // Dirección
      if (!this.form.Direccion) {
        this.errors.Direccion = 'Ingrese su dirección.';
      }

      // Sexo
      if (this.form.FKID_Sexo === 0) {
        this.errors.FKID_Sexo = 'Selecciona tu sexo.';
      }

      // Correo
      const re = /\S+@\S+\.\S+/;
      if (!this.form.Correo.trim()) {
        this.errors.Correo = 'Ingresa tu correo electrónico.';
      } else if (!re.test(this.form.Correo)) {
        this.errors.Correo = 'Ingresa un correo válido.';
      }

      // Contraseña y confirmación
      if (!this.form.Contrasena) {
        this.errors.Contrasena = 'Ingresa una contraseña.';
      } else if (!this.passwordValid) {
        this.errors.Contrasena = 'La contraseña no cumple los criterios.';
      }

      if (!this.confirmPassword) {
        this.errors.confirmPassword = 'Confirma la contraseña.';
      } else if (!this.passwordsMatch) {
        this.errors.confirmPassword = 'Las contraseñas no coinciden.';
      }

      // Términos
      if (!this.aceptaTerminos) {
        this.errors.aceptaTerminos = 'Debes aceptar términos y condiciones.';
      }

      // Si algún mensaje no está vacío, devolvemos false
      return Object.values(this.errors).every(msg => !msg);
    },

    async registrar() {
      // Primero chequea que la contraseña y términos estén OK
      if (!this.canSubmit) {
        Swal.fire({
          icon: 'warning',
          title: 'Validación incompleta',
          text: 'La contraseña debe cumplir todos los criterios y debes aceptar los términos.',
        });
        return;
      }

      // Luego valida el resto de campos
      if (!this.validateForm()) {
        Swal.fire({
          icon: 'error',
          title: 'Formulario incompleto',
          text: 'Por favor completa todos los campos en el formulario para poder registrarte.',
        });
        return;
      }

      try {
        await axios.post('http://localhost:3001/api/auth/register', this.form);
        Swal.fire({
          icon: 'success',
          title: '¡Registro exitoso!',
          text: 'Ahora puedes iniciar sesión.',
          confirmButtonText: 'Ir a Iniciar Sesión'
        }).then(() => {
          this.$router.push('Iniciar_Sesion');
        });

      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Ocurrió un error',
          text: 'No se pudo registrar el usuario. Intenta más tarde.',
        });
      }
    }
  }
};
</script>

<style>
  form {
    max-width: 500px;
    margin: 50px auto;
    padding: 2rem;
    background-color: #ffffff;
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  form h2 {
    text-align: center;
    color: #2c3e50;
    margin-bottom: 1.5rem;
  }

  .form-group {
    margin-bottom: 1rem;
  }

  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: #34495e;
    font-weight: 600;
  }

  .form-group input,
  .form-group select {
    width: 100%;
    padding: 0.6rem;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
  }

  .form-group input:focus,
  .form-group select:focus {
    border-color: #2980b9;
    outline: none;
  }

  button[type="submit"] {
    width: 100%;
    padding: 0.8rem;
    background-color: #2980b9;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.3s ease;
    margin-top: 1rem;
  }

  button[type="submit"]:hover {
    background-color: #1c5980;
  }

  .hidden {
    display: none;
  }

  .form-group {
        margin-bottom: 1rem;
      }

/* Ya no necesitamos display: list-item en .criteria */
.criteria {
  margin-top: 0.5rem;
}

/* Contenedor justo debajo del campo */
.criteria {
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  width: 100%;     /* que ocupe todo el ancho del form-group */
}

/* Lista limpia, sin bullets, en bloque */
.criteria-list {
  list-style: none;    /* quita los puntos */
  padding: 0;          /* quita padding */
  margin: 0;           /* quita margin */
  display: block;      /* vuelve al comportamiento normal */
  width: 100%;         /* asegúrate que no sobresalga */
}

/* Cada línea en bloque y con sangría para el icono */
.criteria-list li {
  display: block;      /* cada ítem en su propia línea */
  margin: 0.3rem 0;    /* espacio vertical */
  padding-left: 1.2rem;/* sangría para dejar espacio al icono */
  text-indent: -1.2rem;/* hace que el icono empiece fuera de la sangría */
  font-size: 0.9rem;
}

  .valid {
    color: green;
  }

  .invalid {
    color: red;
  }

/* Contenedor general de la línea de términos */
.terminos-linea {
  display: flex;
  flex-direction: column;   /* stackea el label y el error */
  align-items: center;      /* centra horizontalmente todo el bloque */
  margin-top: 1.5rem;
}

/* Label que contiene checkbox + texto */
.checkbox-container {
  display: inline-flex;
  align-items: center;      /* alinea verticalmente centro */
  gap: 0.5rem;              /* espacio entre checkbox y texto */
  font-size: 0.95rem;
  color: #34495e;
  cursor: pointer;
}

/* Ajuste del checkbox */
.checkbox-container input[type="checkbox"] {
  width: 1.25em;
  height: 1.25em;
  margin: 0;
  accent-color: #2980b9;
}

/* Enlace dentro del texto */
.checkbox-container a {
  color: #2980b9;
  text-decoration: none;
  margin-left: 0.25rem;
}
.checkbox-container a:hover {
  text-decoration: underline;
}

/* Mensaje de error centrado debajo */
.terminos-linea .error-message {
  margin-top: 0.5rem;
  text-align: center;
}

  .error-message {
    color: red;
    font-size: 0.9rem;
    margin-top: 0.25rem;
  }
</style>