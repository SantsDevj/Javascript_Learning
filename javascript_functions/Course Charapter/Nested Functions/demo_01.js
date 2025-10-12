function outer(){
    console.log('Olá')
    function inner(){
        console.log('bem-vindo')
    }
    console.log(inner())
}
console.log(outer())