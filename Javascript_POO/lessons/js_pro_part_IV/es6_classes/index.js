//ES6 Classes

// function Programmer(name, prefLang){
//     this.name = name
//     this.prefLang = prefLang

//     this.code= function(){
//         console.log(`${this.name} is coding in ${this.prefLang}`);
        
//     }
// }

class Programmer{
    constructor(name, prefLang){
        this.name = name
        this.prefLang = prefLang
    }

    code(){
        console.log(`${this.name} is coding in ${this.prefLang}`);
    }
}

const programmer = new Programmer('Santos', 'Java')
programmer.code()