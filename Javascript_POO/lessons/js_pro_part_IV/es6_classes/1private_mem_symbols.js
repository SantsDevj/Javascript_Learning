const _lang = Symbol()
const _code = Symbol()
class Programmer{
    constructor(name, lang){
        //not truly private, just a naming convention
        //More private, but still acessible through reflection
        this[_lang] = lang

    }

    //private method
    [_code](){
        console.log(`${this.name} is coding in ${this[_lang]}`);
        
    }
}

const prog = new Programmer(' Santos', ' Java')

const language = Object.getOwnPropertySymbols(prog)[0]

console.log(prog[language]);