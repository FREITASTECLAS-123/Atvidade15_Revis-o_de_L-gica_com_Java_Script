let codigos = [];
let encontrado = false;

// Preenche o vetor
for (let i = 0; i < 8; i++) {
    codigos[i] = Number(prompt("Digite o código do produto " + (i + 1) + ":"));
}

// Código que será removido
let codigo = Number(prompt("Digite o código que deseja remover:"));

// Busca e substituição
for (let i = 0; i < 8; i++) {
    if (codigos[i] == codigo) {
        codigos[i] = 0;
        encontrado = true;
        break;
    }
}

// Resultado
if (encontrado) {
    alert("Produto removido com sucesso!");
} else {
    alert("Produto não existe.");
}

// Exibe o vetor atualizado
alert("Vetor atualizado: " + codigos.join(", "));