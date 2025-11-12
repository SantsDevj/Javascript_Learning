const prompt = require('prompt-sync')()

function converterSemana(dias, parSemana_Ano){
    if(parSemana_Ano == 1){
        return dias / 7
    }
    if(parSemana_Ano == 2){
        return dias / 365
    } else if(parSemana_Ano > 2){
        return `Este parâmetro é inválido: ${parSemana_Ano}`
    }
} 

console.log('CONVERSOR DE SEMANAS')
console.log('Diga quantos dias são neste ano?')

let dias = Number(prompt())

console.log('Desejas conveter este dia em?\n1.Semana\n2.Ano')

let resposta = Number(prompt('Insira a sua resposta: '))

switch(resposta){
    case 1:
        const exibirRes = () =>{
            console.log('Exibido as informações do usuário')
        }
        break
    case 2:
        break
}