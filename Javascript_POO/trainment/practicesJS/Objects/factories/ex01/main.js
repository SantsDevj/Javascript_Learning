function criarSanduiche(pao, recheio){
    return{
        pao,
        recheio,
        sanduiche(){
            console.log(`Nome pão: ${pao}\nNome recheio: ${recheio}`);
            
        }
    }
}

const sandes = criarSanduiche('Crocodilo', 'Frango')

sandes.sanduiche()