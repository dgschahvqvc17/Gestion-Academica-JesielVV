const cards = document.getElementById("cards");

async function cargarEstudiantes() {
    cards.innerHTML = "";

    const snapshot = await db.collection("estudiantes").get();

    snapshot.forEach(doc => {
        const data = doc.data();

        let promedio = calcularPromedio(data.calificaciones);

        cards.innerHTML += `
        <div class="col-md-4">
            <div class="card p-3 mb-3">
                <h5>${data.nombre}</h5>
                <p>${data.carrera}</p>
                <p><b>Promedio:</b> ${promedio}</p>

                <button class="btn btn-warning btn-sm" onclick="editar('${doc.id}')">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="eliminar('${doc.id}')">Eliminar</button>
            </div>
        </div>`;
    });
}

function calcularPromedio(calificaciones) {
    if (!calificaciones) return 0;

    let valores = Object.values(calificaciones);
    if (valores.length === 0) return 0;

    let suma = valores.reduce((a, b) => a + b, 0);
    return (suma / valores.length).toFixed(2);
}

async function eliminar(id) {
    await db.collection("estudiantes").doc(id).delete();
    cargarEstudiantes();
}

async function editar(id) {
    const nuevoNombre = prompt("Nuevo nombre:");
    if (!nuevoNombre) return;

    await db.collection("estudiantes").doc(id).update({
        nombre: nuevoNombre
    });

    cargarEstudiantes();
}

document.getElementById("buscar").addEventListener("input", async (e) => {
    const texto = e.target.value.toLowerCase();

    cards.innerHTML = "";

    const snapshot = await db.collection("estudiantes").get();

    snapshot.forEach(doc => {
        const data = doc.data();

        if (
            data.nombre.toLowerCase().includes(texto) ||
            data.carrera.toLowerCase().includes(texto)
        ) {
            let promedio = calcularPromedio(data.calificaciones);

            cards.innerHTML += `
            <div class="col-md-4">
                <div class="card p-3 mb-3">
                    <h5>${data.nombre}</h5>
                    <p>${data.carrera}</p>
                    <p><b>Promedio:</b> ${promedio}</p>
                </div>
            </div>`;
        }
    });
});

document.getElementById("minProm").addEventListener("input", async (e) => {
    const min = parseFloat(e.target.value);

    if (isNaN(min)) return cargarEstudiantes();

    cards.innerHTML = "";

    const snapshot = await db.collection("estudiantes").get();

    snapshot.forEach(doc => {
        const data = doc.data();
        let promedio = calcularPromedio(data.calificaciones);

        if (promedio >= min) {
            cards.innerHTML += `
            <div class="col-md-4">
                <div class="card p-3 mb-3">
                    <h5>${data.nombre}</h5>
                    <p>${data.carrera}</p>
                    <p><b>Promedio:</b> ${promedio}</p>
                </div>
            </div>`;
        }
    });
});

async function verRiesgo() {
    cards.innerHTML = "";

    const snapshot = await db.collection("estudiantes").get();

    snapshot.forEach(doc => {
        const data = doc.data();
        let promedio = calcularPromedio(data.calificaciones);

        if (promedio < 3.0) {
            cards.innerHTML += `
            <div class="col-md-4">
                <div class="card p-3 mb-3 border-danger">
                    <h5>${data.nombre}</h5>
                    <p>${data.carrera}</p>
                    <p class="text-danger"><b>Promedio:</b> ${promedio}</p>
                    <span class="badge bg-danger">En Riesgo</span>
                </div>
            </div>`;
        }
    });
}

cargarEstudiantes();