import * as THREE from 'three';
import { Player } from './modules/player.js';
import { Hotel } from './modules/hotel.js';

const canvas = document.querySelector('#game-canvas');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x110000, 0.02);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const hotel = new Hotel(scene);
const player = new Player(camera, renderer.domElement, scene, hotel); 
scene.add(player.getObject());

// --- CONFIGURACIÓN DE LA UI (MODAL) ---
const instructions = document.getElementById('instructions');
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.getElementById("close");

// --- DATOS DE LAS SORPRESAS (Extraídos de tu HTML) ---
const sorpresas = {
  1: { titulo: "Habitación 1 💌", texto: "Hola mi amor. Bienvenida a tu calendario. Eres lo mejor que me ha pasado este año. Gracias por existir. 💖" },
  2: { titulo: "Habitación 2 📸", texto: "Deysi, me gustas mucho, te quiero mucho...", imagen: "foto.jpg" },
  3: { titulo: "Habitación 3 🎶", texto: "Recordarte aquel día en el karaoke...", enlace: "https://open.spotify.com/intl-es/track/0pqnGHJpmpxLKifKRmU6WP?si=cad67b06dfec4914", textoEnlace: "Escuchar la canción 🎵" },
  4: { titulo: "Habitación 4 👆", texto: `<div id="juego-texto" style="font-size: 1.3rem; font-weight: bold; color: #ff003c; cursor: pointer; padding: 20px; border: 2px dashed #ff003c; border-radius: 15px; background: #2a0b12; text-align: center; transition: transform 0.1s;">Toca aquí... 👆</div>` },
  5: { titulo: "Habitación 5 🌸", texto: "Tienes una sonrisa que ilumina hasta mis días más grises. ✨" },
  6: { titulo: "Habitación 6 🥟", texto: `<div style="text-align: center; padding: 10px;"><p id="instruccion-galleta" style="color: #d4af37; font-weight: bold; margin-bottom: 15px;">Toca el wantán 3 veces para abrirlo 👇</p><div id="galleta-click" style="cursor: pointer; transition: transform 0.1s; user-select: none; display: inline-block;" onclick="romperGalleta()"><img src="wantan.webp" alt="Wantán" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; box-shadow: 0 4px 10px rgba(0,0,0,0.5); border: 3px solid #d4af37;"></div><div id="mensaje-fortuna" style="display: none; background: #2a0b12; border: 3px double #d4af37; padding: 20px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); margin-top: 15px; animation: pop 0.5s ease;"><h3 style="font-family: 'Dancing Script', cursive; font-size: 1.8rem; color: #d4af37; margin-bottom: 10px;">Decreto de Amor</h3><p style="font-family: 'Georgia', serif; font-size: 0.95rem; color: #f5e6e8; line-height: 1.6;">Yo, Jair, declaro en este día 6 de diciembre que:<br><br>Eres la mujer más hermosa que han visto mis ojos.<br>Me encanta tu risa y tu forma de ser.<br>Y tengo prohibido dejarte de amar.<br><br><b>Firmado: Tu novio que te ama. 💖</b></p></div></div>` },
  7: { titulo: "Habitación 7 🎁", texto: "Perdon por la tardanza, pero sigo vivo jajaja, hoy decirte que me dio una ansiedad terrible no poder comunicarme contigo, que me moria por mandarte un mensaje, aunque sabia que no ibas a poder contestar porque tambien tabas trabajando, pero bueno yo toy medio loquito y me gusta cantar casi susurrando y hay una cancion que me gusta mucho y quiero dedicarte, es la cancion que se escucha de fondo, espero te guste amor, No te aparte de mi amada mía." },
  8: { titulo: "Habitación 8 ☕", texto: `<div style="text-align: center; padding: 10px;"><p style="font-size: 1.05rem; margin-bottom: 15px;">Perdón por olvidar hacer este día, fue un descuido mío. Pero bueno, espero que me perdones y quiero decirte que te lo compensaré, tenlo por seguro amor. </p><hr style="border-color: #d4af37; margin: 20px 0;"><h3 style="font-family: 'Dancing Script', cursive; font-size: 1.8rem; color: #d4af37; margin-bottom: 10px;">Vale Oficial 🎟️</h3><p style="font-size: 0.95rem; margin-bottom: 15px;">Este vale es canjeable por:</p><p style="font-weight: bold; font-size: 1.2rem; color: #ff003c;">¡Una cita en la pista de patinaje! ⛸️</p><p style="font-size: 0.85rem; color: #aaa; margin-top: 15px;">(Válido para cuando tú quieras, mi amor)</p></div>` },
  9: { titulo: "Habitación 9 🌙", texto: `<div style="text-align: center; padding: 10px;"><p style="font-weight: bold; margin-bottom: 15px; font-size: 1.1rem;">Antes de dormir, respóndeme esto...</p><p style="margin-bottom: 20px;">¿Qué soy para ti?</p><button class="btn-juego" onclick="alert('¡Y tu aunque no quieras vas a ser mi esposa! 😂💍💖')">A) Un tonto</button><button class="btn-juego" onclick="alert('¡Y tu aunque no quieras vas a ser mi esposa! 😂💍💖')">B) Tu tonto favorito</button><button class="btn-juego" onclick="alert('¡Y tu aunque no quieras vas a ser mi esposa! 😂💍💖')">C) El amor de tu vida</button></div>` },
  10: { titulo: "Habitación 10 💫", texto: "De verdad que me da una ansiedad horrible no verte hace 3 dias, osea solo son 3 dias, pero wow, nose lo siento como si fuera una vida que no te veo,te extraño muchoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo." },
  11: { titulo: "Habitación 11 🧸", texto: "Eres mi lugar favorito en el mundo." },
  12: { titulo: "Habitación 12 🎈", texto: "Recuerda lo mucho que vales." },
  13: { titulo: "Habitación 13 🍫", texto: "Si fueras un dulce serías mi favorito." },
  14: { titulo: "Habitación 14 🌹", texto: "14 razones más para amarte." },
  15: { titulo: "Habitación 15 🎬", texto: "Mi película favorita es contigo." },
  16: { titulo: "Habitación 16 🎧", texto: "Cada canción me recuerda a ti." },
  17: { titulo: "Habitación 17 🌮", texto: "Te llevaré a comer lo que te gusta." },
  18: { titulo: "Habitación 18 🐣", texto: "Eres mi persona favorita." },
  19: { titulo: "Habitación 19 🎨", texto: "Si dibujara la perfección, te dibujaría a ti." },
  20: { titulo: "Habitación 20 ❄️", texto: "Contigo siempre es verano." },
  21: { titulo: "Habitación 21 🎁", texto: "Mi regalo favorito ya lo tengo: tú." },
  22: { titulo: "Habitación 22 ✨", texto: "Gracias por este año." },
  23: { titulo: "Habitación 23 🕯️", texto: "Mañana es Nochebuena." },
  24: { titulo: "Habitación 24 ❤️", texto: "¡Feliz Nochebuena, Deysi! Te amo muchísimo. 💘" }
};

instructions.addEventListener('click', () => { player.controls.lock(); });
player.controls.addEventListener('lock', () => { 
    instructions.classList.add('hidden'); 
    if(modal) modal.classList.remove('show');
});
player.controls.addEventListener('unlock', () => { 
    if (modal && !modal.classList.contains('show')) {
        instructions.classList.remove('hidden'); 
    }
});

let isTransitioning = false;
let currentRoomNumber = 0;

// --- FUNCIÓN PARA MOSTRAR EL REGALO ---
function mostrarSorpresa(dia) {
    const s = sorpresas[dia] || { titulo: `Habitación ${dia}`, texto: "Sorpresa sorpresa... 💝" };
    modalTitle.textContent = s.titulo;

    let contenidoHTML = `<p>${s.texto}</p>`;
    if (s.imagen) contenidoHTML += `<img src="${s.imagen}" alt="Recuerdo">`;
    if (s.enlace) {
        const textoBoton = s.textoEnlace || "Abrir enlace";
        contenidoHTML += `<a href="${s.enlace}" target="_blank" class="btn-link">${textoBoton}</a>`;
    }

    modalBody.innerHTML = contenidoHTML;
    modal.classList.add("show");

    // Lógica para los minijuegos
    if (dia === 4) {
        let toques = 0;
        const cajaTexto = document.getElementById("juego-texto");
        const mensajes = [
            "Toca aquí... 👆", "Otra porfa", "Sigue tocando...", "Si mami sigue dándole...",
            "¡Más rápido! 🥵", "No te rindas 🥵...", "Estás muy cerca...", "¡No pares! 🚀",
            "sigue sigue sigue, esta es la última..", "¡Mentira, faltan más! 😂😂😂😂 jajajaj",
            "Ahora sí, el último toque...", "¡JAJAJA! Te amo muchísimo 💖💖💖"
        ];
        cajaTexto.addEventListener("click", () => {
            if (toques < 11) {
                toques++;
                cajaTexto.textContent = mensajes[toques];
                cajaTexto.style.transform = "scale(0.95)";
                setTimeout(() => cajaTexto.style.transform = "scale(1)", 100);
            }
        });
    }

    if (dia === 6) {
        window.toquesGalleta = 0;
        window.romperGalleta = function() {
            window.toquesGalleta++;
            const galleta = document.getElementById("galleta-click");
            const instruccion = document.getElementById("instruccion-galleta");
            const mensaje = document.getElementById("mensaje-fortuna");
            if (window.toquesGalleta === 1) {
                instruccion.textContent = "¡Uy! Casi... Toca 2 veces más 👇";
                galleta.style.transform = "scale(0.8) rotate(-10deg)";
                setTimeout(() => galleta.style.transform = "scale(1) rotate(0deg)", 100);
            } else if (window.toquesGalleta === 2) {
                instruccion.textContent = "¡Solo falta 1 toque! 👇";
                galleta.style.transform = "scale(0.8) rotate(-10deg)";
                setTimeout(() => galleta.style.transform = "scale(1) rotate(0deg)", 100);
            } else if (window.toquesGalleta === 3) {
                galleta.style.display = "none";
                instruccion.style.display = "none";
                mensaje.style.display = "block";
            }
        };
    }
}

// --- LÓGICA DE LA HABITACIÓN ---
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    player.update(delta);
    hotel.animate(delta, player.controls.getObject().position);

    if (player.controls.isLocked && !isTransitioning) {
        const playerPos = player.controls.getObject().position;
        
        // Comprobar si estamos en el regalo
        if (hotel.currentBounds === hotel.roomBounds && hotel.giftTrigger.containsPoint(playerPos)) {
            player.controls.unlock();
            mostrarSorpresa(hotel.currentRoom);
            // Lo teletransportamos al pasillo para que no vuelva a saltar el trigger
            hotel.exitRoom(playerPos);
        }

        // Comprobar si estamos en la puerta de salida
        if (hotel.currentBounds === hotel.roomBounds && hotel.roomExitTrigger.containsPoint(playerPos)) {
            player.controls.unlock();
            instructions.classList.remove('hidden');
            // Aquí podrías mostrar un mensaje de "¿Salir?" en lugar del regalo
            hotel.exitRoom(playerPos);
        }

        // Comprobar puertas del pasillo
        if (hotel.currentBounds === hotel.hallBounds) {
            const hitMessage = hotel.checkTriggers(playerPos);
            if (hitMessage) {
                // Si es una puerta desbloqueada, entramos
                if (hitMessage.includes("Habitación")) {
                    const match = hitMessage.match(/Habitación (\d+)/);
                    if (match) {
                        currentRoomNumber = parseInt(match[1]);
                        hotel.enterRoom(playerPos, currentRoomNumber);
                    }
                } 
                // Si es una puerta bloqueada, avisamos
                else if (hitMessage.includes("cerrada")) {
                    alert(hitMessage);
                }
            }
        }
    }

    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

closeBtn.onclick = () => {
    modal.classList.remove('show');
    player.controls.lock();
};

animate();