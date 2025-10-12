//Este exercício é para praticar a expressão de uma função
const prompt = require('prompt-sync')()
//Função para calcular 

const calcs = function(a, b){
    let opcoes = ['1.Adição', '2.Subtracção', '3.Multiplicaçào', '4.Divisão']
    for(let i = 0; i < opcoes.length; i++){
        console.log(opcoes[i])
    }
    console.log('Escolha uma das opções:')
    let opcs = Number(prompt())
    
    switch(opcs){
        case 1:
            console.log(a + b)
            break;
        case 2:
            return a - b
            break;
        case 3:
            return a * b
            break;
        case 4:
            return a/b
            break;
        default:
            console.log('Esta opção é inválda')
            break;
    }
}

console.log('---------------------CALCULADORA---------------------')
console.log('Insira dois números:')
let num1 = Number(prompt('Insira o primeiro número:  '))
let num2 = Number(prompt('Insira o segundo número: '))
calcs(num1, num2)