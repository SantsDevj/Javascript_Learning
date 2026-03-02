class Programmer{
    constructor(name, prefLang){
        this.name = name
        this.prefLang = prefLang
    }

    code(){
        console.log(`${this.name} is coding in ${this.prefLang}`);
    }

    static compareSkill(prog1, prog2){
        return prog1.prefLang === prog2.prefLang
    }
}

const dev = new Programmer('Santos', 'Java')
const dever = new Programmer('Nuno', 'HTML')

console.log(Programmer.compareSkill(dev, dever));
