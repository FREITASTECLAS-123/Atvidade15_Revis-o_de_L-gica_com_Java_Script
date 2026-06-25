let Inicio=Number(prompt("Digite o inicio do intervalo: "));
let Fim=Number(prompt("Digite o fim do intervalo: "));

let soma=0;

for(let i = Inicio;i<=Fim;i++){
    if(i % 3 ===0 || i % 5 ===0){
        soma+=i;
    }
}
console.log(`A soma é ${soma}`);