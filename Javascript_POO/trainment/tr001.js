//Neste Prática irei criar um objecto e irei colocar atributos, a medida do desenvolvimento do programa

//Class Animal
let Animal = {
    nome,
    peso,
    idade,
    especie,
    
    //Métodos
    locomover: function(){
        console.log('Efectuar Locomoção');
        
    },

    comer: function(){
        console.log('Alimentar-se');
        
    }
}

function AnimalSelvagem(nome, peso, idade, especie){
    this.nome = nome
    this.peso = peso
    this.idade = 0
    this.especie = especie
    
    this.locomover = function(){
        console.log('Efectuar Locomoção');
    }
    this.alimentar = function(){
        console.log('Alimentar-se');
    }
}