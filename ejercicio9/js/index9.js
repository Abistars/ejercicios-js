let nota = Number(prompt("Ingrese la nota"));

if (nota >= 90 && nota <= 100) {
    console.log("Calificación: A");
} else if (nota >= 80 && nota <= 89) {
    console.log("Calificación: B");
} else if (nota >= 70 && nota <= 79) {
    console.log("Calificación: C");
} else {
    console.log("Reprobado");
}