const _language = new WeakMap()

class Programmer{
    constructor(name, language){
        this.name = name
        _language.set(this, language)

        // Object.defineProperty(this, 'language', {
        //     get: function(){
        //         return _language.get(this)
        //     }
        // })
    }
    get language(){
        return _language.get(this)
    }


    set language(newLang){
        if(!newLang){
            throw new Error('Language cannot be empty')
        } else{
            _language.set(this, newLang)
        }
    }
    // getLanguage(){
    //     return _language.get(this)
    // }
}

const programmer = new Programmer('Santos', 'java')
// console.log(progrmmer.getLanguage());
console.log(programmer.language);


programmer.language = 'Ruby'
console.log(programmer.language);

