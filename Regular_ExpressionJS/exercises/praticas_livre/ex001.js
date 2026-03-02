
let frase = 'Eu amo meu Jesus'
let fraseregex = /jesus/i

let result = fraseregex.test(frase)
console.log(result)

let frase1 = 'Há um lugar, onde todos estão em paz e convivem com Deus'
let frase2 = 'Há um lugar, onde todos moram com Deus para sempre'

let frase3 = 'Eu amo ler a bíblia'

let fraseRegexp = /^Há um lugar/i
let fraseregexps = /Há./

let result2 = fraseRegexp.test(frase3)
let result3 = fraseregexps.test(frase1)

console.log(result3);
