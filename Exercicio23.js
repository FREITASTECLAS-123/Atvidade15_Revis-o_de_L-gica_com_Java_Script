let A = [];
let B = [];
let resultado = "";

// Preenche a matriz A (2x3)
for (let i = 0; i < 2; i++) {
    A[i] = [];

    for (let j = 0; j < 3; j++) {
        A[i][j] = Number(prompt("Digite o valor da posição A[" + i + "][" + j + "]:"));
    }
}

// Monta a matriz B (3x2) como transposta de A
for (let i = 0; i < 3; i++) {
    B[i] = [];

    for (let j = 0; j < 2; j++) {
        B[i][j] = A[j][i];
    }
}

// Exibe a matriz B
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
        resultado += B[i][j] + "\t";
    }
    resultado += "\n";
}

alert("Matriz Transposta:\n\n" + resultado);