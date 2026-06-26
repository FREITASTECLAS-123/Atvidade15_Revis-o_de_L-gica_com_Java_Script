let matriz = [];
let soma = 0;

// Preenche a matriz
for (let i = 0; i < 4; i++) {
    matriz[i] = [];

    for (let j = 0; j < 4; j++) {
        matriz[i][j] = Number(prompt("Digite o valor da posição [" + i + "][" + j + "]:"));

        // Soma apenas os elementos da segunda coluna
        if (j == 1) {
            soma += matriz[i][j];
        }
    }
}

// Exibe a soma
alert("Soma da segunda coluna: " + soma);