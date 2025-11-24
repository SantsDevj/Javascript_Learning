const prompt = require('prompt-sync')()

console.log('EXEMPLO DE FUNÇÒES PURAS')
const calcularMedia = (nota1,nota2) =>{
    let media 
    media = (nota1 + nota2) / 2
    let res = media >= 10 ? 'Aprovado' : 'Reprovado'
    return res

}

console.log(calcularMedia(10,12));
