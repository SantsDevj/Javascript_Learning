function Carro(nome, marca, anoFabr){
    this.nome = nome
    this.marca = marca
    this.anoFabr = anoFabr
}
const carro = new Carro('Ford', 'Ford', 2012)
console.log(carro.constructor);

module.export = Carro