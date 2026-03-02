const criarInimigos = (id, vidaNiv) =>{
    return{
        id: Math.random() * id,
        vidaNiv: 100,
        showDetail(){
            return `ID: ${id}\nNível vida: ${vidaNiv}`
        }
    }
}

const enemy = criarInimigos(10, 10)
console.log(enemy.showDetail())
