const prompt = require('prompt-sync')()

//Criando a função
const somarNums = function(...numeros){
    let soma = 0 //variavel para receber a soma de todos valores

    for(let i = 0; i < numeros.length; i++){
        soma += numeros[i]
    }
    return soma
}   

//corpo do programa

console.log('SOMADOR DE NÚMEROS')

console.log(`O resultado da soma é igual à ${somarNums(1,2,3,4,5,6,7)}`)