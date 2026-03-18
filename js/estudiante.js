class Estudiante extends Persona {
    constructor(nombre, edad, email, carrera, semestre) {
        super(nombre, edad, email);
        this.carrera = carrera;
        this.semestre = semestre;
        this.materias = [];
        this.calificaciones = new Map();
    }

    agregarMateria(materia, calificacion) {
        this.materias.push(materia);
        this.calificaciones.set(materia, calificacion);
    }

    calcularPromedio() {
        let suma = 0;
        let count = 0;

        for (let nota of this.calificaciones.values()) {
            suma += nota;
            count++;
        }

        return count === 0 ? 0 : (suma / count).toFixed(2);
    }
}