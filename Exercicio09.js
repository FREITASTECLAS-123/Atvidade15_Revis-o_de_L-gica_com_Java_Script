let senha=prompt("Digite sua senha: ");
let contador=0;
while(senha!=="segredo123" && contador<3){
    contador++;
    console.log(`Senha incorreta`);
    senha=prompt("Digite a senha novamente: ");
    
   
    }
    if(senha==="segredo123"){
        console.log(`Acesso permitido!`)
    }else{
        console.log(`Conta bloqueada`)
    }
    
   
