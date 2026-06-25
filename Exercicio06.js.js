let num=Number(prompt("Digite um número inteiro: "));
let triplo;
let quadrado;
triplo=num*3;
quadrado= num * num;

if(num % 2 ===0){
    console.log(`${num} é par, o triplo dele é ${triplo}`);
}else if (num % 2 !==0){
    console.log(`${num} é ímpar, o quadrado dele é ${quadrado}`);
}