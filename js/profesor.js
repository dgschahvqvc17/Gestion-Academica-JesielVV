class Profesor extends Persona {
    constructor(nombre, edad, email, departamento, materiasDictadas) {
        super(nombre, edad, email);
        this.departamento = departamento;
        this.materiasDictadas = materiasDictadas;
    }
}