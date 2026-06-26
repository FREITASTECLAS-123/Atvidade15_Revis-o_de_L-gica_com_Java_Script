let vetor = [];

// Preenche o vetor
for (let i = 0; i < 10; i++) {
    vetor[i] = Number(prompt("Digite o " + (i + 1) + "º número:"));
}

// Inverte o vetor sem criar outro
for (let i = 0; i < 5; i++) {
    let temp = vetor[i];
    vetor[i] = vetor[9 - i];
    vetor[9 - i] = temp;
}

// Exibe o vetor invertido
alert("Vetor invertido: " + vetor.join(", "));