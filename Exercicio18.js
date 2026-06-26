let A = [];
let B = [];
let C = [];

// Preenche o vetor A
for (let i = 0; i < 5; i++) {
    A[i] = Number(prompt("Digite o " + (i + 1) + "º elemento do vetor A:"));
}

// Preenche o vetor B
for (let i = 0; i < 5; i++) {
    B[i] = Number(prompt("Digite o " + (i + 1) + "º elemento do vetor B:"));
}

// Intercala os vetores
for (let i = 0; i < 5; i++) {
    C.push(A[i]);
    C.push(B[i]);
}

// Exibe o vetor C
alert("Vetor C: " + C.join(", "));