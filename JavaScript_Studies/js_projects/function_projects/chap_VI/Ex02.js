//callback

//HOF

processarLista = (lista, funcaoOperacao =() =>{
    return ()=>{
        for(let i = 0; i < lista.length; i++){
            console.log(`Resultado dos elementos da nova lista\n${lista[i]**2}`);
            
        }
    }
})

const processar = processarLista(2)
console.log(processar());


