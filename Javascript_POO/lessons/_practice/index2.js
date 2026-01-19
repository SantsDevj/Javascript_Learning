//Prototype vs instance members

function Programmer(name, prefLang){
    this.name = name
    this.prefLang = prefLang
}

Programmer.prototype.writeCode = function(){
    console.log(`${this.name} writes code in ${this.prefLang}`);

}

Programmer.prototype.toString = function(){
    return `Programmer: ${this.name}. Language: ${this.prefLang}`
}

const jsProgrammer = new Programmer('Alice', 'PHP')
jsProgrammer.writeCode()