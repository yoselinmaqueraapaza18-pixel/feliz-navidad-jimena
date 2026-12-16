
// ELEMENTOS
const contenedorNieve = document.getElementById("snow-container");
const botonInicio = document.getElementById("btnInicio");
const musica = document.getElementById("musica");
const controlMusica = document.getElementById("controlMusica");

const portada = document.querySelector(".portada");
const bienvenida = document.querySelector(".bienvenida");
const escenaArbol = document.getElementById("escenaArbol");
// ELEMENTOS DE LA TERCERA ESCENA
const botonCarta = document.getElementById("btnCarta");
const escenaCarta = document.getElementById("escenaCarta");
const botonAbrirCarta = document.getElementById("btnAbrirCarta");
const sobreContenedor = document.getElementById("sobreContenedor");
const carta = document.getElementById("carta");

// GENERAR COPOS DE NIEVE
function crearNieve() {
    for (let i = 0; i < 65; i++) {
        const copo = document.createElement("span");

        copo.classList.add("snowflake");
        copo.textContent = "❄";

        copo.style.left = Math.random() * 100 + "%";
        copo.style.fontSize = (8 + Math.random() * 13) + "px";
        copo.style.animationDuration = (5 + Math.random() * 10) + "s";
        copo.style.animationDelay = Math.random() * 8 + "s";

        contenedorNieve.appendChild(copo);
    }
}

// INICIAR NIEVE
crearNieve();

// ABRIR LA SEGUNDA ESCENA
botonInicio.addEventListener("click", async () => {

    try {
        await musica.play();
        controlMusica.hidden = false;

    } catch (error) {
        console.error("No se pudo reproducir la música:", error);
    }

    bienvenida.hidden = true;
    contenedorNieve.hidden = true;

    portada.classList.add("modo-arbol");
    escenaArbol.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// CONTROL DE MÚSICA
controlMusica.addEventListener("click", () => {

    if (musica.paused) {
        musica.play();

        controlMusica.textContent = "♫";
        controlMusica.setAttribute("aria-label", "Pausar música");

    } else {
        musica.pause();

        controlMusica.textContent = "▶";
        controlMusica.setAttribute("aria-label", "Reanudar música");
    }
});

// ======================================
// ÁRBOL DE NAVIDAD ANIMADO EN 3D
// ======================================

const canvasArbol = document.getElementById("arbolCanvas");
const ctxArbol = canvasArbol.getContext("2d");

const ancho = canvasArbol.width;
const alto = canvasArbol.height;

let giroArbol = 0;

// Crear luces del árbol
const lucesArbol = Array.from({ length: 180 }, () => {
    const altura = Math.random();

    return {
        altura,
        angulo: Math.random() * Math.PI * 2,
        tamano: 1.5 + Math.random() * 2.5,
        brillo: Math.random() * Math.PI * 2,
        velocidad: 0.03 + Math.random() * 0.04
    };
});

// Crear nieve
const nieveArbol = Array.from({ length: 100 }, () => ({
    x: Math.random() * ancho,
    y: Math.random() * alto,
    tamano: 1 + Math.random() * 3,
    velocidad: 0.5 + Math.random() * 1.5
}));

// Dibujar estrella superior
function dibujarEstrella(x, y, radio) {
    ctxArbol.save();
    ctxArbol.translate(x, y);
    ctxArbol.fillStyle = "#ffe6a0";
    ctxArbol.shadowColor = "#ffd45c";
    ctxArbol.shadowBlur = 25;

    ctxArbol.beginPath();

    for (let i = 0; i < 10; i++) {
        const angulo = (Math.PI / 5) * i - Math.PI / 2;
        const r = i % 2 === 0 ? radio : radio * 0.45;

        const px = Math.cos(angulo) * r;
        const py = Math.sin(angulo) * r;

        if (i === 0) {
            ctxArbol.moveTo(px, py);
        } else {
            ctxArbol.lineTo(px, py);
        }
    }

    ctxArbol.closePath();
    ctxArbol.fill();
    ctxArbol.restore();
}

// Dibujar árbol
function dibujarArbol() {
    ctxArbol.clearRect(0, 0, ancho, alto);

    const centroX = ancho / 2;
    const baseY = 570;
    const alturaArbol = 440;
    const radioArbol = 165;

    // Resplandor de la base
    const resplandor = ctxArbol.createRadialGradient(
        centroX, baseY, 5,
        centroX, baseY, 210
    );

    resplandor.addColorStop(0, "rgba(255, 197, 90, 0.22)");
    resplandor.addColorStop(1, "rgba(255, 197, 90, 0)");

    ctxArbol.fillStyle = resplandor;
    ctxArbol.fillRect(0, 350, ancho, 300);

    // Tronco
    ctxArbol.fillStyle = "#70452c";
    ctxArbol.fillRect(centroX - 20, baseY - 5, 40, 65);

    // Giro 3D
    giroArbol += 0.008;

    // Ordenar luces según profundidad
    const puntos = lucesArbol.map(luz => {
        const radio = (1 - luz.altura) * radioArbol;
        const angulo = luz.angulo + giroArbol;

        const x = Math.cos(angulo) * radio;
        const z = Math.sin(angulo) * radio;

        const perspectiva = 0.72 + (z / radioArbol) * 0.28;

        return {
            x: centroX + x * perspectiva,
            y: baseY - luz.altura * alturaArbol,
            z,
            tamano: luz.tamano * perspectiva,
            luz
        };
    });

    puntos.sort((a, b) => a.z - b.z);

    // Cuerpo verde del árbol
    ctxArbol.save();

    ctxArbol.beginPath();
    ctxArbol.moveTo(centroX, baseY - alturaArbol);
    ctxArbol.lineTo(centroX - radioArbol, baseY);
    ctxArbol.lineTo(centroX + radioArbol, baseY);
    ctxArbol.closePath();

    const verde = ctxArbol.createLinearGradient(
        centroX - radioArbol, 0,
        centroX + radioArbol, 0
    );

    verde.addColorStop(0, "#073b2b");
    verde.addColorStop(0.5, "#14734a");
    verde.addColorStop(1, "#052d24");

    ctxArbol.fillStyle = verde;
    ctxArbol.shadowColor = "#2acb83";
    ctxArbol.shadowBlur = 18;
    ctxArbol.fill();

    ctxArbol.restore();

    // Cinta roja en espiral
    ctxArbol.save();
    ctxArbol.beginPath();

    for (let i = 0; i <= 220; i++) {
        const t = i / 220;
        const radio = (1 - t) * radioArbol;
        const angulo = t * Math.PI * 7 + giroArbol;

        const x = Math.cos(angulo) * radio;
        const z = Math.sin(angulo) * radio;
        const perspectiva = 0.72 + (z / radioArbol) * 0.28;

        const px = centroX + x * perspectiva;
        const py = baseY - t * alturaArbol;

        if (i === 0) {
            ctxArbol.moveTo(px, py);
        } else {
            ctxArbol.lineTo(px, py);
        }
    }

    ctxArbol.strokeStyle = "#d71935";
    ctxArbol.lineWidth = 9;
    ctxArbol.lineCap = "round";
    ctxArbol.shadowColor = "#ff304b";
    ctxArbol.shadowBlur = 12;
    ctxArbol.stroke();
    ctxArbol.restore();

    // Luces brillantes
    puntos.forEach(punto => {
        const luz = punto.luz;

        luz.brillo += luz.velocidad;

        const intensidad = 0.5 + Math.sin(luz.brillo) * 0.5;

        ctxArbol.beginPath();
        ctxArbol.arc(
            punto.x,
            punto.y,
            punto.tamano * (0.8 + intensidad * 0.5),
            0,
            Math.PI * 2
        );

        ctxArbol.fillStyle =
            intensidad > 0.5 ? "#ffe9a6" : "#ffffff";

        ctxArbol.shadowColor = "#ffe58a";
        ctxArbol.shadowBlur = 5 + intensidad * 12;
        ctxArbol.fill();
    });

    // Estrella y lazo
    dibujarEstrella(centroX, baseY - alturaArbol - 15, 19);

    ctxArbol.save();
    ctxArbol.fillStyle = "#d71935";
    ctxArbol.shadowColor = "#ff304b";
    ctxArbol.shadowBlur = 12;

    ctxArbol.beginPath();
    ctxArbol.ellipse(centroX - 10, baseY - alturaArbol - 35, 15, 8, -0.4, 0, Math.PI * 2);
    ctxArbol.ellipse(centroX + 10, baseY - alturaArbol - 35, 15, 8, 0.4, 0, Math.PI * 2);
    ctxArbol.fill();

    ctxArbol.beginPath();
    ctxArbol.arc(centroX, baseY - alturaArbol - 35, 5, 0, Math.PI * 2);
    ctxArbol.fill();

    ctxArbol.restore();

    // Nieve en movimiento
    nieveArbol.forEach(copo => {
        copo.y += copo.velocidad;
        copo.x += Math.sin(copo.y * 0.01) * 0.4;

        if (copo.y > alto) {
            copo.y = -5;
            copo.x = Math.random() * ancho;
        }

        ctxArbol.beginPath();
        ctxArbol.arc(copo.x, copo.y, copo.tamano, 0, Math.PI * 2);
        ctxArbol.fillStyle = "rgba(255,255,255,0.8)";
        ctxArbol.fill();
    });

        requestAnimationFrame(dibujarArbol);
}

// Iniciar animación
dibujarArbol();


// PASAR A LA TERCERA ESCENA: CARTA
botonCarta.addEventListener("click", () => {
    escenaArbol.hidden = true;
    escenaCarta.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ABRIR EL SOBRE Y MOSTRAR LA CARTA
botonAbrirCarta.addEventListener("click", () => {
    sobreContenedor.classList.add("abierto");

    setTimeout(() => {
        sobreContenedor.hidden = true;
        carta.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 850);
});
