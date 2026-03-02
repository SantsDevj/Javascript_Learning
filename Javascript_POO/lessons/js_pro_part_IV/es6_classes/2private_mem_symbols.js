class Programmer{
    #language

    constructor(name, language){
        this.name = name
        this.#language = language
    }
    //Truly private method
    #code(){
        console.log(`Coding in ${this.#language}`);
        
    }

}

const programmer = new Programmer('Santos', 'java')
console.log(programmer);
