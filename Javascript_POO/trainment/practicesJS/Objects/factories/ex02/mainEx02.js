const criarLamapada = (nome, tipoLamp) =>{
    return{
        nome,
        tipoLamp,
        acender(){
            console.log('Acender a lâmpada')
            
        },
        apagar(){
            console.log('Apagar a Lâmpada')
            
        }
    }
}


const lamp = criarLamapada('LampGen', 'LED')
lamp.apagar()
lamp.acender()