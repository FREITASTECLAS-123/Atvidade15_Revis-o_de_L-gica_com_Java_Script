let saldo=Number(prompt("Digite seu saldo atual: "));
let saque=Number(prompt("Digite o valor de saque: "));
let novosaldo=Number
novosaldo=saldo-saque

if(saque<=saldo){
    
    console.log(`Saque realizado com sucesso! Novo saldo: ${novosaldo}R$`)
    
    

}else{
    console.log(`Saldo insuficiente`)
}