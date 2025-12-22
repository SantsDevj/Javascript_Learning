const monitorarProduto = (nomeProduto) =>{
    function imprimirNome(){
        console.log(nomeProduto)
    }
    imprimirNome()
}

let prompt = require('prompt-sync')() 

console.log('Insira um  nome de um produto:')
let nomeProd = String(prompt())

monitorarProduto(nomeProd)