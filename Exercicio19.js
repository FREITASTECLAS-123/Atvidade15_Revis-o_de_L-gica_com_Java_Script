function contarNumeros(vetor) {
    let contador = 0;

    for (let i = 0; i < vetor.length; i++) {
        if (vetor[i] > 50) {
            contador++;
        }
    }

    return contador;
}

let numeros = [];

// Preenche o vetor
for (let i = 0; i < 7; i++) {
    numeros[i] = Number(prompt("Digite o " + (i + 1) + "º número:"));
}

// Chama a função
let resultado = contarNumeros(numeros);

// Exibe o resultado
alert("Quantidade de números positivos e maiores que 50: " + resultado);