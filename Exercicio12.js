function classificarImc(p1,a1){
let imc;
imc=p1/(a1 * a1);{
    if(imc<=18.5){
        return "Abaixo do peso";
    }else if(imc>18.5 && imc<=24.9){
        return "Peso Normal";
    }else if(imc>=25 && imc <=29.9){
        return "Sobre peso";
    }else if(imc>=30){
        return "Obesidade";
        
    }else{
        console.log(`Peso não correspondido`);
    }
}
}
let p1=Number(prompt("Digite seu peso: "))
let a1=Number(prompt("Digite sua altura: "))

let resultado=classificarImc(p1,a1)
console.log(resultado)