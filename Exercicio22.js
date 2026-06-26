let matriz = [];
let resultado = "";

// Preenche a matriz
for (let i = 0; i < 3; i++) {
    matriz[i] = [];

    for (let j = 0; j < 3; j++) {
        matriz[i][j] = Number(prompt("Digite o valor da posição [" + i + "][" + j + "]:"));
    }
}

// Lê o fator multiplicador
let fator = Number(prompt("Digite o fator multiplicador:"));

// Multiplica os elementos da matriz
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        matriz[i][j] = matriz[i][j] * fator;
    }
}

// Monta a tabela para exibição
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        resultado += matriz[i][j].toFixed(2) + "\t";
    }
    resultado += "\n";
}

// Exibe a matriz
alert(resultado);