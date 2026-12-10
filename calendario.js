
const competiciones = {
    "2026-11-7": [
        "Red Bull Batalla Regional Chile Norte - Chile",
        "Gazir contra Todos - Gijón, España"
    ],
    "2026-11-14": [
        "FMS España - Jornada 1 - Sevilla, España",
        "FMS Colombia - Jornada 2 - Cali, Colombia",
        "Gran Final Internacional Supremacía MC - Por confirmar"
    ],
    "2026-11-21": [
        "High Bars - Por confirmar",
        "FMS Argentina - Jornada 2 - Montevideo, Uruguay",
        "Red Bull Batalla - Final Nacional México - Ciudad de México"
    ],
    "2026-11-27": [
        "Red Bull Batalla - Final Sudamérica - Bogotá, Colombia"
    ],
    "2026-11-28": [
        "Red Bull Batalla - Final Centroamérica - Bogotá, Colombia",
        "Batalla de Campeones México - México",
        "Royal League - Jornada 1 - Valencia, España"
    ],
    "2026-12-4": [
        "Freestyle World Cup - Jornada 1 - Colombia"
    ],
    "2026-12-5": [
        "Red Bull Batalla - Final Nacional México - Ciudad de México"
    ],
    "2026-12-6": [
        "Freestyle World Cup - Jornada 1 - Caracas, Venezuela"
    ],
    "2026-12-10": [
        "Freestyle World Cup - Jornada 2 - Monterrey, México"
    ],
    "2026-12-12": [
        "Freestyle World Cup - Gran Final - Arena CDMX, México"
    ],
    "2026-12-26": [
        "FMS Chile - Jornada 2 - Santiago, Chile"
    ],
    "2027-1-30": [
        "Freestyle Attack - Por confirmar"
    ],
    "2027-1-31": [
        "Red Bull Batalla - Final Nacional Chile - Chile"
    ],
    "2027-2-6": [
        "Red Bull Batalla - Final Nacional Chile - Chile"
    ],
    "2027-2-20": [
        "Red Bull Batalla - Final Nacional Estados Unidos - Los Ángeles, EE. UU.",
        "FMS España - Jornada 3 - Madrid, España"
    ],
    "2027-2-27": [
        "Red Bull Batalla - Final Nacional España - España"
    ],
    "2027-3-6": [
        "Red Bull Batalla - Final Nacional España - Tenerife, España"
    ],
    "2027-3-20": [
        "Red Bull Batalla - Final Internacional 2027 - Lima, Perú"
    ]
};

const nombresMeses = [
    "ENERO", "FEBRERO", "MARZO", "ABRIL",
    "MAYO", "JUNIO", "JULIO", "AGOSTO",
    "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"
];

let fechaActual = new Date(2026, 10, 1);

function mostrarCalendario() {
    const anio = fechaActual.getFullYear();
    const mes = fechaActual.getMonth();

    document.getElementById("mes-anio").textContent =
        nombresMeses[mes] + " " + anio;

    const calendario = document.getElementById("calendario-dias");
    calendario.innerHTML = "";

    const diasSemana = ["L", "M", "X", "J", "V", "S", "D"];

    diasSemana.forEach(dia => {
        const elemento = document.createElement("div");
        elemento.textContent = dia;
        elemento.style.fontWeight = "bold";
        calendario.appendChild(elemento);
    });

    let primerDia = new Date(anio, mes, 1).getDay();
    primerDia = (primerDia + 6) % 7;

    const totalDias = new Date(anio, mes + 1, 0).getDate();

    for (let i = 0; i < primerDia; i++) {
        calendario.appendChild(document.createElement("div"));
    }

    for (let dia = 1; dia <= totalDias; dia++) {
        const elemento = document.createElement("div");
        elemento.textContent = dia;
        elemento.classList.add("dia");

        const clave = `${anio}-${mes + 1}-${dia}`;

        if (competiciones[clave]) {
            elemento.classList.add("competicion");
        }

        elemento.addEventListener("click", function() {
            mostrarInformacion(clave);
        });

        calendario.appendChild(elemento);
    }
}

function mostrarInformacion(clave) {
    const informacion = document.getElementById("informacion-competicion");

    if (competiciones[clave]) {
        informacion.innerHTML = "<h3>COMPETICIONES</h3>";

        competiciones[clave].forEach(nombre => {
            const p = document.createElement("p");
            p.textContent = nombre;
            informacion.appendChild(p);
        });
    } else {
        informacion.innerHTML =
            "<p>No hay competiciones registradas para este día.</p>";
    }
}

document.getElementById("anterior").addEventListener("click", function() {
    fechaActual.setMonth(fechaActual.getMonth() - 1);
    mostrarCalendario();
});

document.getElementById("siguiente").addEventListener("click", function() {
    fechaActual.setMonth(fechaActual.getMonth() + 1);
    mostrarCalendario();
});

mostrarCalendario();
