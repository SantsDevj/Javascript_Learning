function realizarTarefa(callback){
    console.log('Tarefa a Decorrer')

    callback();
}

const minhaFuncaoCallback = () =>{
    console.log("O callback foi chamado! Tarefa Secundário concluída")
}

realizarTarefa(minhaFuncaoCallback)