const prompt = require('prompt-sync')()
//Função de cálculo do fator pelos valores

const multiImprime = (fator = 1, ...valor) =>{
    let resVar = [];
    for (let index = 0; index < valor.length; index++) {
        resVar.push(valor[index] * fator);
    }
    return resVar
}
console.log(multiImprime(2, 2, 3, 3, 4, 5))