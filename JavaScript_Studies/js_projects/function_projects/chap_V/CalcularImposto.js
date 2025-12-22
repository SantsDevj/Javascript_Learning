const calcularImposto = (base, taxa) =>{
    function calculo(){
        return `O resultado do cálculo do imposto é igual à ${base * taxa}`
    }
    return calculo()
}

let taxa = 0.25
let base = 25
console.log(calcularImposto(base, taxa));


