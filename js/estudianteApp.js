const selectEstudiante = document.getElementById("selectEstudiante");
const listaMaterias = document.getElementById("listaMaterias");
const promedioLabel = document.getElementById("promedio");

let estudianteActual = null;

async function cargarEstudiantesSelect() {
    const snapshot = await db.collection("estudiantes").get();

    selectEstudiante.innerHTML = "<option value=''>Seleccione...</option>";

    snapshot.forEach(doc => {
        const data = doc.data();

        selectEstudiante.innerHTML += `
            <option value="${doc.id}">
                ${data.nombre} - ${data.carrera}
            </option>`;
    });
}

selectEstudiante.addEventListener("change", async () => {
    const id = selectEstudiante.value;

    if (!id) return;

    const doc = await db.collection("estudiantes").doc(id).get();
    estudianteActual = { id: doc.id, ...doc.data() };

    mostrarMaterias();
});

function mostrarMaterias() {
    listaMaterias.innerHTML = "";

    const calificaciones = estudianteActual.calificaciones || {};

    let suma = 0;
    let count = 0;

    for (let materia in calificaciones) {
        const nota = calificaciones[materia];

        suma += nota;
        count++;

        listaMaterias.innerHTML += `
        <div class="d-flex justify-content-between align-items-center border p-2 mb-2 rounded">
            <div>
                <b>${materia}</b> - ${nota}
            </div>

            <div>
                <button class="btn btn-warning btn-sm" onclick="editarNota('${materia}')">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="eliminarMateria('${materia}')">Eliminar</button>
            </div>
        </div>`;
    }

    const promedio = count === 0 ? 0 : (suma / count).toFixed(2);
    promedioLabel.innerText = promedio;
}

async function agregarMateria() {
    if (!estudianteActual) {
        alert("Selecciona un estudiante");
        return;
    }

    const materia = document.getElementById("materia").value;
    const nota = parseFloat(document.getElementById("nota").value);

    if (!materia || isNaN(nota)) return;

    estudianteActual.calificaciones = estudianteActual.calificaciones || {};
    estudianteActual.calificaciones[materia] = nota;

    await db.collection("estudiantes").doc(estudianteActual.id).update({
        calificaciones: estudianteActual.calificaciones
    });

    mostrarMaterias();
}

async function editarNota(materia) {
    const nuevaNota = prompt("Nueva nota:");

    if (nuevaNota === null) return;

    estudianteActual.calificaciones[materia] = parseFloat(nuevaNota);

    await db.collection("estudiantes").doc(estudianteActual.id).update({
        calificaciones: estudianteActual.calificaciones
    });

    mostrarMaterias();
}

async function eliminarMateria(materia) {
    delete estudianteActual.calificaciones[materia];

    await db.collection("estudiantes").doc(estudianteActual.id).update({
        calificaciones: estudianteActual.calificaciones
    });

    mostrarMaterias();
}

document.getElementById("formEstudiante").addEventListener("submit", async (e) => {
    e.preventDefault();

    const estudiante = {
        nombre: nombre.value,
        edad: parseInt(edad.value),
        email: email.value,
        carrera: carrera.value,
        semestre: semestre.value,
        calificaciones: {}
    };

    await db.collection("estudiantes").add(estudiante);

    alert("Estudiante guardado");

    cargarEstudiantesSelect();
});

cargarEstudiantesSelect();