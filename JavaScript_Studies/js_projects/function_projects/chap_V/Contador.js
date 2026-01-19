function criarContador(valorInicial){
    
    let contador = valorInicial
    return () =>{
        while(contador <= 10){
            return contador++
        }
    }
    
}

const meuContador = criarContador(1)

console.log(meuContador);
