let num1=Number(prompt("Digite um dos lados do triângulo: "))
let num2=Number(prompt("Digite o segundo lado do triângulo: "))
let num3=Number(prompt("Digite o último lado do triângulo: "))

if(num1===num2 && num1===num3){
    console.log(`Triângulo equilátero`)
    
}else if(num1 ===num2 && num1===num3 || num2===num1 && num2===num1 || num3===num1 && num3===num2){
    console.log(`Triângulo Isósceles`)
    
}else{
    console.log(`Triângulo Escaleno`)
}