//Função para obter a data actual
const obterDataActual = () =>{
    const data = new Date()

    let dataActual = data.getDate()
    
    return dataActual
}


console.log(obterDataActual());
