const executarDepois =  (temposSegundo, callback) =>{
    temposSegundo.setTimeout(() => {
        
    }, timeout);
    callback()
}
const terminartarefa = () =>{
    console.log('A taefa terminou!')
}

executarDepois(3, terminartarefa)