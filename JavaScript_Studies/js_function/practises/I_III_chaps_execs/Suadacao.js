const prompt = require('prompt-sync')()

//função para saudação

const greet = function(nome, saudacao = 'Olá'){
    console.log(`${saudacao}! ${nome}.`)
}

//corpo do programa
console.log('SEJA BEM-VINDO')
console.log('Qual é o seu nome?')
let nomeUser = String(prompt())

//Chamando a função
greet(nomeUser)
