let operation = prompt("Ingrese que quiere realizar: suma, resta, division,  multiplicacion")
let numO = Number(prompt("Ingresa el primer número:"));
let numT = Number(prompt("Ingresa el segundo número:"));

function arimeticOperation(numOne, numTwo, op) {
    switch (op) {
        case "suma":
            let suma = numOne + numTwo
            console.log("El resultado de la suma es: ", suma)
            break;
        case "resta":
            let resta = numOne - numTwo
            console.log("El resultado es: ", resta)
            break;
        case "multiplicacion":
            let multiplicacion = numOne * numTwo
            console.log("El resultado de la multiplicacion es: ", multiplicacion)
            break;
        case "division":
            let division = numOne / numTwo
            console.log("El resultado de la division es: ", division)
            break;

        default:
            console.log("Operacion incorrecta")
            break;
    }

}

arimeticOperation(numO, numT, operation)

