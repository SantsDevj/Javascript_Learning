const prompt = require('prompt-sync')()

//Função para calcular a área do círculo

const calcularAreaCirculo = function(raio = 0.0){
    let areaCirculo 
    return areaCirculo = Math.PI * raio**2
}

console.log('-----------------------------------\n  CALCULADORA DE ÁREA DE CÍRCULO\n-----------------------------------')

console.log('Insira o valor do raio: ')
let raioValue = Number(prompt('Insira aqui: '))

if(raioValue < 0){
    console.log('Erro! O valor inserido é inválido.')
} else{
    console.log(`O valor da área do círculo, de acordo com o raio (${raioValue}).\nÉ igual à ${calcularAreaCirculo(raioValue)}`)
}