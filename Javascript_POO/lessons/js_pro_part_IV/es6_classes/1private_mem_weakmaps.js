const _language = new WeakMap()
const _work = new WeakMap()

class Programmer{
    constructor(name, lang){
        this.name = name
        
        //Store language is a WeakMap with 'this' as the key
        _language.set(this, lang)

        //Store a private method in a weakMap
        _work.set(this, () =>{
            console.log(`${this.name} is coding in ${_language.get(this)}`);
            
        })

    }
    code() {
        //Across and invoke private method
        _work.get(this)()
    }

}

const programmer = new Programmer('Santos', 'java')

programmer.code()