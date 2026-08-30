// 1. Suma de N números naturales
let n = Number(prompt("Ingrese el número límite N"));
let suma1 = 0;

for (let i = 1; i <= n; i++) {
    suma1 += i;
}

document.write("La suma de los primeros " + n + " números naturales es: " + suma1);

// 2. Promedio de notas y aprobación
let nombre = prompt("Ingrese el nombre del estudiante");
let n1 = Number(prompt("¿Cuántas notas va a ingresar?"));
let sum = 0;

for (let i = 1; i <= n; i++) {
    let nota = Number(prompt("Ingrese la nota #" + i));
    sum += nota;
}

let promedio = sum / n;

document.write("Estudiante: " + nombre + "<br>");
document.write("Promedio: " + promedio + "<br>");

if (promedio >= 3) {
    document.write("Resultado: Aprobado");
} else {
    document.write("Resultado: Reprobado");
}

// 3. Ingresar números hasta "FIN"
let entrada = prompt("Ingrese un número entero (o escriba FIN para terminar)");
let suma = 0;
let cantidad = 0;

while (entrada !== "FIN") {
    let numero = Number(entrada);
    suma += numero;
    cantidad++;

    entrada = prompt("Ingrese otro número (o escriba FIN para terminar)");
}

document.write("Cantidad de números ingresados: " + cantidad + "<br>");
document.write("Suma total: " + suma);

// 4. Tabla de multiplicar ascendente hasta 30
let numero1 = Number(prompt("Ingrese un número para su tabla de multiplicar"));

for (let i = 1; i <= 30; i++) {
    document.write(numero1 + " x " + i + " = " + (numero1 * i) + "<br>");
}

// 5. Tabla de multiplicar descendente
let numero = Number(prompt("Ingrese un número para su tabla de multiplicar"));

for (let i = 30; i >= 1; i--) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

// 6. Contar del 1 al 30 en intervalos
let intervalo1 = Number(prompt("Ingrese el intervalo"));

for (let i = 1; i <= 30; i += intervalo1) {
    document.write(i + "<br>");
}

// 7. Contar del 30 al 1 en intervalos
let intervalo = Number(prompt("Ingrese el intervalo"));

for (let i = 30; i >= 1; i -= intervalo) {
    document.write(i + "<br>");
}

// 8. Edad de 10 estudiantes: menores y mayores
let menores = 0;
let mayores = 0;

for (let i = 1; i <= 10; i++) {
    let edad = Number(prompt("Ingrese la edad del estudiante #" + i));

    if (edad < 18) {
        menores++;
    } else {
        mayores++;
    }
}

document.write("Cantidad de estudiantes menores de edad: " + menores + "<br>");
document.write("Cantidad de estudiantes mayores de edad: " + mayores);

// 9. Adivinar número con Math.random() en 3 intentos
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 3;
let acerto = false;

for (let i = 1; i <= intentos; i++) {
    let intento = Number(prompt("Intento #" + i + ": adivine el número entre 1 y 100"));

    if (intento === numeroSecreto) {
        document.write("¡Felicidades! Adivinó el número en el intento #" + i);
        acerto = true;
        break;
    } else if (intento < numeroSecreto) {
        document.write("El número es mayor. Le quedan " + (intentos - i) + " intentos.<br>");
    } else {
        document.write("El número es menor. Le quedan " + (intentos - i) + " intentos.<br>");
    }
}

if (!acerto) {
    document.write("<br>Se acabaron los intentos. El número era: " + numeroSecreto);
}
