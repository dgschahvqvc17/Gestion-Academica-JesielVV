class Persona {
    constructor(nombre, edad, email) {
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
    }

    mostrarInfo() {
        return `${this.nombre} (${this.edad} años) - ${this.email}`;
    }
}