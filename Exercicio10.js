function calcularmediaponderada(n1,n2,p1,p2){
let media=(n1 * p1 + n2 * p2) / (p1 + p2);
return media
}
let n1=Number(prompt("Digite a primeira nota: "))
let n2=Number(prompt("Digite a segunda nota: "))
let p1=Number(prompt("Digite o primeiro peso: "))
let p2=Number(prompt("Digite o segundo peso: "))
let resultado= calcularmediaponderada(n1,n2,p1,p2)
console.log(resultado)

  
    
