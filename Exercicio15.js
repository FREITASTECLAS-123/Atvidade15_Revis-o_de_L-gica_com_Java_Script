let notas = [];
let soma = 0;

// Preenche o vetor e soma as notas
for (let i = 0; i < 8; i++) {
    notas[i] = Number(prompt("Digite a nota do aluno " + (i + 1) + ":"));
    soma += notas[i];
}

// Calcula a média
let media = soma / 8;

alert("Média da turma: " + media.toFixed(2));

// Exibe as notas abaixo da média
for (let i = 0; i < 8; i++) {
    if (notas[i] < media) {
        alert("Índice: " + i + " | Nota: " + notas[i]);
    }
}