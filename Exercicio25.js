function mostrarInventario(produtos, estoque) {
    let resultado = "";

    for (let i = 0; i < 4; i++) {
        let total = estoque[i][0] + estoque[i][1];
        resultado += produtos[i] + " - Total em estoque: " + total + "\n";
    }

    alert(resultado);
}

let produtos = [];
let estoque = [];

// Lê os nomes dos produtos
for (let i = 0; i < 4; i++) {
    produtos[i] = prompt("Digite o nome do produto " + (i + 1) + ":");
}

// Lê o estoque das duas filiais
for (let i = 0; i < 4; i++) {
    estoque[i] = [];

    for (let j = 0; j < 2; j++) {
        estoque[i][j] = Number(prompt(
            "Digite o estoque de " + produtos[i] +
            " na Filial " + (j + 1) + ":"
        ));
    }
}

// Chama a função
mostrarInventario(produtos, estoque);