const prompt = require('prompt-sync')()

console.log('Insira um valor:')
let value1 = Number(prompt())

console.log('Insira um outro valor:')
let value2 = Number(prompt())


const calcSoma = function(a, b){
    return a + b;
}

console.log(`O resultado da operação soma é ${calcSoma(value1, value2)}`)