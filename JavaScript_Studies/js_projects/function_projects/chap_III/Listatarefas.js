const prompt = require('prompt-sync')()

const criarListatarefas = (prioridade = 'baixa', ...tarefas) =>{


    return `Prioridade das Tarefas:\n${prioridade}\nLista de Tarefas\n${tarefas.toString()}`
}



console.log('-------------------------------------\nCRIAR TAREFAS\n---------------------------------------------');
console.log('Quantas tarefas pretendes criar?');

let numTask = Number(prompt())

console.log('Insira as tarefas:');

let tarefas = []
for(let i = 0; i < numTask; i++){
    tarefas.push(String(prompt()))
}

console.log('Qual é a prioridade destas tarefas?');
let priority = String(prompt())

//chamando a função
console.log('INFORMAÇÕES DAS TAREFAS:');

console.log(criarListatarefas(priority, tarefas));

