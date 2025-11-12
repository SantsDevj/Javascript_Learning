const saudacoes = nome =>{
    console.log(`Olá ${nome}`)
}

const somarNums = (num1, num2) => num1 + num2;

const prompt = require('prompt-sync')()
console.log('Insira o seu nome')
const nome = String(prompt())

saudacoes(nome)
console.log('Insira o primeiro número')
let num1 = Number(prompt())

console.log('Insira o segundo número:')
let num2 = Number(prompt())

console.log(`O resultado é igual à \n${somarNums(num1,num2)}.`)