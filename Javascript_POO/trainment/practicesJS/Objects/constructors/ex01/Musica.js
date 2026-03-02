function Musica(titulo, duracao){
    this.titulo = titulo
    this.duracao = duracao
    
    //Exercício número 2
    this.tocar = () =>{
        console.log(`Tocar a música: ${titulo}`)
        
    }

}


const msc = new Musica('Galileu', 5)

console.log(msc.duracao)
msc.tocar()