function prepararSaudacao(saudacao){

    return function(nome){
        return `${saudacao}, ${nome}`
    }
}

const saudar = prepararSaudacao('Como é que é')

console.log(saudar('João!'))