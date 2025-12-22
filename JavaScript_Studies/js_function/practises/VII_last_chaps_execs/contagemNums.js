const contagemRegr = (numero) =>{
    if(numero <= 0){
        console.log('Contagem terminada!');
        return
    }
    console.log(numero);
    contagemRegr(--numero)
}


contagemRegr(20)