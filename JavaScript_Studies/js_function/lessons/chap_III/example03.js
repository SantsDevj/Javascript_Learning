const prompt = require('prompt-sync')()

console.log('Insira o número do dia de semana:')
let diaSem = Number(prompt())

function printDiaSemana(dia = 0){
    switch (dia) {
        case 0:
            console.log('Por favor! Insira um número')
            break;
        case 1:
            console.log('Segunda')
            break;
        case 2:
            console.log('Terça-Feira')
            break;
        case 3:
            console.log('Quarta-Feira')
            break;
        default:
            break;
    }
}

console.log(printDiaSemana(diaSem))