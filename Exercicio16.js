let numeros = [];
let pares = [];
let impares = [];

// Preenche o vetor principal
for (let i = 0; i < 10; i++) {
    numeros[i] = Number(prompt("Digite o " + (i + 1) + "º número:"));

    if (numeros[i] % 2 == 0) {
        pares.push(numeros[i]);
    } else {
        impares.push(numeros[i]);
    }
}

// Exibe os vetores
alert("Vetor original: " + numeros.join(", "));
alert("Vetor de pares: " + pares.join(", "));
alert("Vetor de ímpares: " + impares.join(", "));