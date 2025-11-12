const prompt = require('prompt-sync')()

/*Praticando: 
Arrow Function
Rest Parameters
Default Parameters
Nested Function
Callbacks
Closure
*/

//Funções para calcular Idade
function verificadorIdade(idade = 0){
    return calcularIdade = () =>{
        let diasAno = 24 * 365
        let resDias //esta variável armazena o resultado
        resDias = idade * diasAno
        
        return `Você tem ${resDias} dias`
    }
}

console.log("CALCULADORA DE IDADE")

console.log('Quantos anos tens?')
let anos = Number(prompt())

const res = verificadorIdade(anos)

console.log(res())

