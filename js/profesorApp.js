document.getElementById("formProfesor").addEventListener("submit", async (e) => {
    e.preventDefault();

    const profesor = {
        nombre: nombre.value,
        edad: edad.value,
        email: email.value,
        departamento: departamento.value,
        materiasDictadas: materias.value.split(",")
    };

    await db.collection("profesores").add(profesor);

    alert("Profesor guardado");
});