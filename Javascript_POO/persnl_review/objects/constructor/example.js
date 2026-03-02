function Programmer (name, prefLang){
    this.name = name
    this.prefLang = prefLang

    this.writeCode = function(){
        console.log(`${this.name} writes ${this.prefLang} code`);
        
    }
}

const programmer = new Programmer('Andrew', 'Ruby')
programmer.writeCode()