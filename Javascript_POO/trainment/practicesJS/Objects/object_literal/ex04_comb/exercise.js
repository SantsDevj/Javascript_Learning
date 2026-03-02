const celular = {
    marca: 'Redmi',
    ano_lanca: '2020',
    modelo: 'Redmi Note 10'

}

const verificarBateria = () =>{
    
    const cel = celular

    const keys = Object.keys(cel)
    for(let key in keys){
        console.log(key);
        
    }
}

verificarBateria(celular)