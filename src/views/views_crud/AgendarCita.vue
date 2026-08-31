<template>
    <div class="app-content">
        <div class="calendar-container">
        <UsuarioNavbar />
        <h2>Agendar Cita</h2>

        <table class="calendar-table">
            <thead>
            <tr>
                <th>Hora</th>
                <th v-for="d in diasSemana" :key="d.date">
                {{ d.weekday }}<br/><small>{{ d.date }}</small>
                </th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="hora in horas" :key="hora.inicio">
                <td>{{ hora.rango }}</td>

                <td v-for="d in diasSemana" :key="d.date" class="cell">
                <div v-if="getCita(d.date, hora.inicio)">
                    <label class="cita-item">
                    <input
                        type="checkbox"
                        :disabled="isTaken(d.date, hora.inicio)"
                        @change="asignarCita(getCita(d.date, hora.inicio))"
                    />
                    {{ getCita(d.date, hora.inicio).nombre_profesional }}
                    </label>
                </div>
                <div v-else class="empty">–</div>
                </td>
            </tr>
            </tbody>
        </table>
        </div>
    </div>
</template>

<script>
    import UsuarioNavbar from '@/components/UsuarioNavbar.vue'
    import Swal from 'sweetalert2'

    export default {
    components: { UsuarioNavbar },
    data() {
        return {
        horas: [
            { rango: '08:00 - 10:00', inicio: '08:00:00' },
            { rango: '10:00 - 12:00', inicio: '10:00:00' },
            { rango: '14:00 - 16:00', inicio: '14:00:00' },
            { rango: '16:00 - 18:00', inicio: '16:00:00' },
            { rango: '18:00 - 20:00', inicio: '18:00:00' }
        ],
        citas: [],
        diasSemana: [],    // [{ date: '2025-05-25', weekday: 'Viernes' }, ...]
        usuario_id: null
        }
    },
    async mounted() {
        this.initDiasSemana()
        this.obtenerUsuario()
        await this.cargarCitas()
    },
    methods: {
        // Decodifica un JWT sin librerías externas
        parseJwt(token) {
        if (!token) return {}
        const [, payloadB64] = token.split('.')
        const base64 = payloadB64.replace(/-/g, '+').replace(/_/g, '/')
        const json = decodeURIComponent(
            atob(base64)
            .split('')
            .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        )
        return JSON.parse(json)
        },

        // 1) Genera los próximos 6 días (incluyendo hoy)
        initDiasSemana() {
        const nombres = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']
        const hoy = new Date()
        this.diasSemana = Array.from({ length: 6 }, (_, i) => {
            const d = new Date(hoy)
            d.setDate(hoy.getDate() + i)
            const iso = d.toISOString().slice(0,10)  // YYYY-MM-DD
            return { date: iso, weekday: nombres[d.getDay()] }
        })
        },

        // 2) Trae tu perfil y saca tu PKID_Paciente usando parseJwt
        obtenerUsuario() {
        try {
            const token = localStorage.getItem('token')
            const payload = this.parseJwt(token)
            this.usuario_id = payload.id
        } catch (e) {
            console.error(e)
            Swal.fire('Error','Token inválido, vuelve a iniciar sesión','error')
            .then(() => this.$router.push('/login'))
        }
        },

        // 3) Carga todas las citas de la semana desde el back
        async cargarCitas() {
        try {
            const token = localStorage.getItem('token')
            const res   = await fetch('http://localhost:3001/api/citas', {
            headers: { Authorization: `Bearer ${token}` }
            })
            this.citas = await res.json()
        } catch (e) {
            console.error(e)
        }
        },

        // Busca una cita que coincida con este día y hora
        getCita(fecha, hora) {
        return this.citas.find(c => c.Fecha_Cita === fecha && c.Hora_Cita === hora) || null
        },

        // Deshabilita checkbox si ya tiene paciente o está completada
        isTaken(fecha, hora) {
        const c = this.getCita(fecha, hora)
        return !c || c.FKID_Paciente !== null || c.FKID_Estado !== 1
        },

        // 4) Al click del checkbox: asignar la cita a este usuario
        async asignarCita(cita) {
        try {
            const token = localStorage.getItem('token')
            const body  = {
            FKID_Paciente: this.usuario_id,
            FKID_Estado:   2   // Por ejemplo, 2 = “Completada”
            }
            const res = await fetch(`http://localhost:3001/api/citas/${cita.PKID_Cita}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
            })
            if (!res.ok) throw new Error('Error al asignar')
            Swal.fire('¡Éxito!','Cita asignada y marcada como completada','success')
            await this.cargarCitas()
        } catch (e) {
            console.error(e)
            Swal.fire('Error','No se pudo asignar la cita','error')
        }
        }
    }
}
</script>

<style scoped>
    .calendar-table {
    width: 100%;
    border-collapse: collapse;
    text-align: center;
    }
    .calendar-table th,
    .calendar-table td {
    border: 1px solid #ddd;
    padding: 0.5rem;
    }
    .cell .cita-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    }
    .empty {
    color: #aaa;
    }

    .app-content {
    margin-left: 300px;  /* deja espacio para la navbar */
    padding: 2rem;       /* un poco de acolchonado */
    }
</style>
