let edad = Number(prompt("Ingrese su edad:"));
let permiso = prompt("¿Tiene permiso? (si/no)");

if (edad >= 18 && permiso == "si") {
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}