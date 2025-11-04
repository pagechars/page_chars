
let nombre1 = "Charly Castañeda"
console.log(nombre1)

let número = 707
console.log(número)
console.log(typeof nombre1)
console.log(typeof número)

let animales = ["Zorro", "Oso", "Mapache", "Gato", "Perro", 10,["México", "Canadá", "USA"]]
console.log(animales)
console.log(animales[6][2])

for (let index = 10; index>= 0; index--) {
    console.log(index)
}   

let ObjetoEnJavascript = {
    Nombre: "Luis",
    Apellido: "García",
    Dirección: "Calle García No.1",
    CódigoPostal: 62345
}

let Persona1 = {
    Nombre: "Beto",
    Apellido: "Gomez",
    Dirección: "Calle Gomez No.2",
    CódigoPostal: 67820
}

let Persona2 = {
    Nombre: "Luna",
    Apellido: "Pérez",
    Dirección: "Calle Pérez No.3",
    CódigoPostal: 62567
}

let Persona3

if (Persona3 >= 18) {
    //console.log("Puedes entrar")
} else {
    //console.log("No puedes entrar")
}

function saludar(params){
    console.log()
}
saludar("Hola, soy de México")

let nombre = "Alejandra"
let apellido = "Garrido"

console.log(2+2)
console.log(2-2)
console.log(2*8)
console.log(10/2)
console.log(10%7)

console.log("Hola mi nombre es " + nombre + "y mi apellido es " + apellido);
console.log(`Hola mi nombre es ${nombre} y mi apellido es ${apellido}`);

function persona(nombre, apellidoPaterno, apellidoMaterno = "Dato faltante") {
    console.log(nombre, apellidoPaterno, apellidoMaterno)
}
persona("Carlos", "Castañeda")