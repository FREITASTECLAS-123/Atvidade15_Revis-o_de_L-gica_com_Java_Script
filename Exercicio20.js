let matriz = [];
let maior;
let linhaMaior = 0;
let colunaMaior = 0;

// Preenche a matriz
for (let i = 0; i < 3; i++) {
    matriz[i] = [];

    for (let j = 0; j < 3; j++) {
        matriz[i][j] = Number(prompt("Digite o valor da posição [" + i + "][" + j + "]:"));

        if (i == 0 && j == 0) {
            maior = matriz[i][j];
        }

        if (matriz[i][j] > maior) {
            maior = matriz[i][j];
            linhaMaior = i;
            colunaMaior = j;
        }
    }
}

// Exibe o resultado
alert(
    "Maior valor: " + maior +
    "\nLinha: " + linhaMaior +
    "\nColuna: " + colunaMaior
);