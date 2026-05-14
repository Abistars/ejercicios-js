let opcion = Number(prompt(
    "Ingrese una opción:\n1 → Saludar\n2 → Mostrar fecha\n3 → Salir"
));

switch (opcion) {
    case 1:
        console.log("Hola, bienvenido");
        break;

    case 2:
        console.log(new Date());
        break;

    case 3:
        console.log("Saliendo del programa");
        break;

    default:
        console.log("Opción no válida");
}