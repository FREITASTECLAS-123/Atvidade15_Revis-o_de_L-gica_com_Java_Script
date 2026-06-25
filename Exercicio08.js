let num=Number(prompt("Digite um número inteiro: "));
let contador=0;

while(num>0){
    num=parseInt(num/10);
    contador++
}
console.log(`Quantidade de dígitos: ${contador}`)