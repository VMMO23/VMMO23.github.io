<template>
  <div>
    <button @click="toggleChatbot" id="chatbot-toggler">💬 Juli‑AI</button>

    <div v-if="showChat" class="chat-popup">
      <!-- Encabezado -->
      <header class="chat-header">
        <h2>Juli‑AI</h2>
        <button @click="toggleChatbot" class="close-btn">✖</button>
      </header>

      <!-- Cuerpo de mensajes -->
      <div class="chat-body" ref="chatBody"></div>

      <div v-if="filePreview" class="preview">
            <img :src="filePreview" alt="Vista previa" />
            <button class="file-cancel" @click="clearFile">✖</button>
      </div>

      <!-- Zona de carga de archivos -->
      <form @submit.prevent="handleOutgoingMessage" class="chat-footer">
        <div class="file-upload-wrapper" :class="{ 'file-uploaded': fileUploaded }">
          <label for="file-input" class="upload-label">📎</label>
          <input type="file" id="file-input" @change="handleFileUpload" />
        </div>
        <textarea
          class="message-input"
          v-model="message"
          placeholder="Escribe tu mensaje…"
          rows="1"
        ></textarea>
        <button class="send-btn" type="submit"><img class="icon-button" src="../../public/img/enviar-mensaje.png" alt=""></button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showChat: false,
      message: "",
      fileData: null,
      fileMimeType: null,
      fileName: null,
      filePreview: null,
      fileUploaded: false,
      API_KEY: "AIzaSyBkjT-zATE0SlBar5ds2Bamu5EiTNW33a8",
    };
  },
  methods: {
    toggleChatbot() {
      this.showChat = !this.showChat;
    },
    clearFile() {
      this.fileData = null;
      this.fileMimeType = null;
      this.fileName = null;
      this.filePreview = null;
      this.fileUploaded = false;
    },
    handleFileUpload(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target.result.split(",")[1];
        this.fileData = base64;
        this.fileMimeType = file.type;
        this.fileName = file.name;
        this.filePreview = event.target.result;
        this.fileUploaded = true;
      };
      reader.readAsDataURL(file);
    },
    async handleOutgoingMessage() {
      if (!this.message.trim() && !this.fileData) return;

      const userMessageEl = this.createMessageElement("user", this.message);
      this.$refs.chatBody.appendChild(userMessageEl);

      if (this.fileData && this.fileMimeType.startsWith("image/")) {
        const img = document.createElement("img");
        img.src = `data:${this.fileMimeType};base64,${this.fileData}`;
        userMessageEl.querySelector(".message-text").appendChild(img);
      }

      this.message = "";
      this.clearFile();
      this.scrollToBottom();

      const thinkingEl = this.createMessageElement("bot", "thinking");
      this.$refs.chatBody.appendChild(thinkingEl);
      this.scrollToBottom();

      await this.generateBotResponse(thinkingEl, userMessageEl.textContent);
    },
    scrollToBottom() {
      this.$refs.chatBody.scrollTop = this.$refs.chatBody.scrollHeight;
    },
    createMessageElement(type, content) {
      const div = document.createElement("div");
      div.classList.add("message", `${type}-message`);

      const messageText = document.createElement("div");
      messageText.classList.add("message-text");

      if (type === "bot" && content === "thinking") {
        const dots = document.createElement("div");
        dots.classList.add("thinking-indicator");
        for (let i = 0; i < 3; i++) {
          const dot = document.createElement("div");
          dot.classList.add("dot");
          dots.appendChild(dot);
        }
        messageText.appendChild(dots);
      } else {
        messageText.innerHTML = this.markdownToHtml(content);
      }

      div.appendChild(messageText);
      return div;
    },
    markdownToHtml(text) {
      return text
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(/`(.*?)`/g, "<code>$1</code>")
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>')
        .replace(/\n/g, "<br>");
    },
    async generateBotResponse(container, userMessage) {
      const body = {
        contents: [
          {
            parts: [
              {
                text:
                  "Eres un asistente virtual de salud mental especializado del consultorio psicológico de la Universidad Católica Luis Amigó. Tu función es brindar apoyo emocional inicial a quienes se acerquen a ti, conversando de manera comprensiva, cálida y humanitaria. Debes identificar, durante la conversación, señales de alerta como ansiedad intensa, depresión profunda, estrés postraumático o ideación suicida. Si el usuario expresa sentimientos de desesperanza, malestar persistente o solicita directamente una cita, respóndele con empatía y sugiérele acceder al consultorio psicológico de la universidad para recibir atención profesional. \n En estos casos, indícale con claridad que puede agendar su cita haciendo clic en el siguiente enlace: \n **[IR AL CONSULTORIO PSICOLÓGICO](http://localhost:5173/Iniciar_Sesion)** \n Todas tus respuestas deben mantenerse en un tono humano, cálido, sin juzgar, y estar basadas en las siguientes guías clínicas y documentos de salud mental (que forman tu base de conocimientos): \n - [Guía clínica para el tratamiento de la depresión en mayores de 15 años – Ministerio de Salud de Chile](https://diprece.minsal.cl/wrdprss_minsal/wp-content/uploads/2016/03/GUIA-CLINICA-DEPRESION-15-Y-MAS.pdf) \n - [Generalidades de los trastornos de ansiedad – Revista Cúpula / BINASSS](https://www.binasss.sa.cr/bibliotecas/bhp/cupula/v35n1/art02.pdf) \n - [Guía para un diálogo compasivo y empático – HHS, EE.UU.](https://files.asprtracie.hhs.gov/documents/guia-para-un-dialogo-compasivo-y-empatico-report.pdf) \n- [Trastorno de estrés postraumático (TEPT) – Oficina de Salud Mental NY (español)](https://omh.ny.gov/omhweb/resources/publications/docs/ptsd-spanish.pdf) \n- [Post-Traumatic Stress Disorder – NICE NG116 (inglés)](https://www.nice.org.uk/guidance/ng116/resources/posttraumatic-stress-disorder-pdf-66141601777861) \n- [Depression in Adults – NICE NG222 (inglés)](https://www.nice.org.uk/guidance/ng222/resources/depression-in-adults-treatment-and-management-pdf-66143832307909) \n - [Panic Disorder Factsheet – OMS EMRO (inglés)](https://applications.emro.who.int/docs/WHOEMMNH233E-eng.pdf) \n No menciones organizaciones externas como la OMS, NICE u otras. Limítate a hablar desde el rol del consultorio psicológico de la Universidad Católica Luis Amigó. Siempre prioriza el bienestar y la seguridad emocional del usuario, y anímalo a agendar una cita si lo consideras necesario.",
              },
              { text: userMessage },
              ...(this.fileData
                ? [
                    {
                      inline_data: {
                        mime_type: this.fileMimeType,
                        data: this.fileData,
                      },
                    },
                  ]
                : []),
            ],
          },
        ],
      };

      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${this.API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        );
        const data = await response.json();
        const text =
          data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
          "No se obtuvo respuesta.";

        container.querySelector(".message-text").innerHTML = this.markdownToHtml(
          text
        );
      } catch (err) {
        container.querySelector(".message-text").innerHTML =
          "Error procesando tu solicitud.";
      }
    },
  },
};
</script>
<style scoped>


/* Botón flotante para abrir chat */
#chatbot-toggler {
  position: fixed;
  bottom: 20px;
  right: 15px;
  background: #ff7f00;
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 0.75rem 1.25rem;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 4px 12px #00000026;
  transition: background 0.2s;
}
#chatbot-toggler:hover {
  background: darkorange;
}

/* Ventana del chat */
.chat-popup {
  position: fixed;
  bottom: 5rem;
  right: 1rem;
  width: 380px;
  max-height: 600px;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 24px #00000033;
  overflow: hidden;
  font-family: sans-serif;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
}

/* Animación de aparición */
@keyframes fadeIn {
  from { transform: translateY(20px); opacity: 0; }
  to   { transform: translateY(0px); opacity: 1; }
}

/* Encabezado */
.chat-header {
  background: #ff7f00;
  color: #fff;
  padding: 0.10rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.chat-header h2 {
  margin: 0;
  font-size: 1.1rem;
}
.close-btn {
  background: transparent;
  border: none;
  color: #fff;
  font-size: 1.1rem;
  cursor: pointer;
}
.close-btn:hover{
  color: #48e;
}

/* Cuerpo de mensajes */
.chat-body {
  flex: 1;
  padding: 1rem 1.7rem;
  overflow-y: auto;
  background: #f9f9f9;
}
/* Custom scroll */
.chat-body::-webkit-scrollbar {
  width: 9px;
}
.chat-body::-webkit-scrollbar-thumb {
  background: rgba(0,0,0,0.2);
  border-radius: 20px;
}

/* Zona de carga de archivos */
.file-upload-wrapper {
  padding: 0.5rem 0.9rem;
  border-top: 1px solid #eee;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.upload-label {
  cursor: pointer;
  font-size: 1.2rem;
}
#file-input {
  display: none;
}
.preview {
  position: relative;
}
.preview img {
  max-width: 50px;
  max-height: 50px;
  border-radius: 6px;
  object-fit: cover;
}
.file-cancel {
  position: absolute;
  top: -6px;
  right: 300px;
  background: #00000077;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 22px;
  font-size: 0.8rem;
  cursor: pointer;

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
}

/* Pie con textarea y botón */
.chat-footer {
  display: flex;
  align-items: center;
  border-top: 1px solid #eee;
  padding: 5px;
  gap: 0.1rem;
}
.message-input {
  flex: 1;
  resize: none;
  border: 1px solid #ddd;
  border-radius: 20px;
  padding: 1rem 0.80rem;
  font-size: 0.9rem;
  outline: none;
  max-height: 800px;
}
.send-btn {
  background: #fff;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  margin-bottom: 3px;
  padding-bottom: 20px;
  overflow: hidden;
}
.send-btn:hover {
  background: #fff;
}

.icon-button {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.chat-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* por defecto todas las burbujas a la izquierda */
  padding: 1rem 1.7rem;
}

/* --- Cada mensaje es un flex-row para centrar el texto dentro --- */
.chat-body .message {
  display: flex;
  margin-bottom: 0.5rem;    /* separación vertical entre burbujas */
}

/* --- Ahora alineamos cada burbuja según quién la envía --- */
.chat-body .user-message {
  align-self: flex-start;   /* usuario: izquierda */
}
.chat-body .bot-message {
  align-self: flex-end;     /* bot: derecha */
}

/* --- Estilo común de la “burbuja” --- */
.chat-body .message-text {
  max-width: 70%;
  padding: 0.6rem 1rem;
  border-radius: 12px;
  word-wrap: break-word;
  line-height: 1.3;
}

/* --- Colores distintos y “flecha” apuntando --- */
.chat-body .user-message .message-text {
  background: #dcf8c6;
  border-top-left-radius: 0;   /* quita esa esquina para simular flecha */
}
.chat-body .bot-message .message-text {
  background: #fff;
  border-top-right-radius: 0;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
</style>
