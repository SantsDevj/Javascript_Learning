class Pessoa{
    constructor(nome, idade){
        this.nome = nome
        this.idade = 0
    }

    infoPessoa(){
        console.log(`Nome:${this.nome}\nIdade: ${this.idade}`)
        
    }
}
module.exports = Pessoa