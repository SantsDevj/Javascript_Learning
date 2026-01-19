function Pessoa(nome, idade){

    //Métodos privados
    let nomeUser = nome
    let idadeUser = idade
    
    //Getters e Setters dos métodos privados
    Object.defineProperties(this, {
        'nome':{
            get: () =>{
                return nomeUser
            },
            set: (insNome) =>{
                if(typeof nomeUser === 'string'){
                    nomeUser = insNome
                } else{
                    console.log('Erro! Insira apenas palavras!');
                }
            }
        },
        'idade':{
            get: () =>{
                return idadeUser
            },
            set: (insIdad) =>{
                if(typeof idadeUser === 'number'){
                    idadeUser = insIdad
                } else{
                    console.log('Erro! Insira apenas números.');
                    
                }
            }
        }
    })

    //Métodos privados
    const caminhar = () =>{
        console.log('Caminhar lentamente');
        
    }

    const showNomeIdade = () =>{
        console.log(`Nome do Usuário: ${this.nome}\nIdade do Usuário: ${this.idade}`);
    }

    this.mostrarDetalhes = () =>{
        showNomeIdade()
    }

    this.locomover = () =>{
        caminhar()
    }
    
}

const pers = new Pessoa('Santos', 20)

pers.nome = 'Salomão'
console.log(pers.nome);

pers.mostrarDetalhes()
pers.locomover()