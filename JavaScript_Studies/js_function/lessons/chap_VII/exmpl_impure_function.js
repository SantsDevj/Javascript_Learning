let taxa = 0.1

const calcularImposto = (valor) =>{
    return valor * taxa
}

console.log(calcularImposto(100));

taxa = 0.3

console.log(calcularImposto(100));
