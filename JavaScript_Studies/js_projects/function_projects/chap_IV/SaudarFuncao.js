const prompt = require('prompt-sync')()

//Criando a funçao de saudação

const saudarPessoa = (nome, idade) =>{
    console.log(`Olá ${nome}, tu tens ${idade}, e é um prazer te conhecer!`)
}

console.log('APP DE SAUDAÇÃO')
console.log('Insira o seu nome: ')
let nome = String(prompt())
console.log('Insira a sua idade: ')
let idade = String(prompt())

//invocando a função
saudarPessoa(nome, idade)