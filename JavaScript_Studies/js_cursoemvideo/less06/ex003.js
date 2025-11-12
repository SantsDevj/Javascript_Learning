let valorDecimal = 12.2

console.log(valorDecimal.toFixed(2))

let dinheirBrasil = 12
let dinheiroMoz = 1000
console.log(dinheirBrasil.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}))

console.log(dinheiroMoz.toLocaleString('en-US', {style: 'currency', currency: 'USD'}))