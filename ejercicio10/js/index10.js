let usuario = prompt("Ingrese el usuario");
let contraseña = prompt("Ingrese la contraseña");

if (usuario === "admin" && contraseña === "1234") {
    console.log("Bienvenido");
} else {
    console.log("Credenciales incorrectas");
}