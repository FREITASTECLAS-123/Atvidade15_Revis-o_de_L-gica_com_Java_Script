let notas = [];
let medias = [];
let resultado = "";

// Preenche a matriz
for (let i = 0; i < 4; i++) {
    notas[i] = [];
    let soma = 0;

    for (let j = 0; j < 3; j++) {
        notas[i][j] = Number(prompt("Digite a nota da Equipe " + (i + 1) + " no " + (j + 1) + "º trimestre:"));
        soma += notas[i][j];
    }

    medias[i] = soma / 3;
}

// Monta o relatório
for (let i = 0; i < 4; i++) {
    resultado += "Equipe " + (i + 1) + ": Média = " + medias[i].toFixed(2) + "\n";
}

// Exibe o relatório
alert(resultado);