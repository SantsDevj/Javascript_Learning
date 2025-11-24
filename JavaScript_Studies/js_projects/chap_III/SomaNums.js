const prompt = require('prompt-sync')()

//fUNÇÃO DE SOMA DE NUMEROS

const somaNums = function(numBase, ...nums){
    const resultSoma = []

    //loop para iterar sobre parâmetro de resto
    for(let i = 0; i < nums.length; i++){
        resultSoma.push(numBase + nums[i])
    }
    return resultSoma
}

console.log('SOMADOR DE NÚMEROS');
console.log('Insira um valor (para base do seu cálculo):');

let valbase = Number(prompt('Insira aqui: '))

let valrestantes = [] //array para os valores para parâmetros restantes

//Iterando sobre array para inserir valores
for(let i = 0; i < 5; i++){
    valrestantes.push(Number(prompt()))
}

console.log(`Exibindo o resultado da Operação:\n${somaNums(valbase, valrestantes)}`);

