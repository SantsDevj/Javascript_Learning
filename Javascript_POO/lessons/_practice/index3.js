//Iterating Instance and Prototype Members


function Programmer(name, prefLang){
    this.name = name
    this.prefLang = prefLang
}

const programmer = new Programmer('Josh', 'Java')

Programmer.prototype.writeCode = function(){
    console.log(`${this.name} writes code in ${this.prefLang}`) 
}

programmer.writeCode()

for(let key in programmer){
    console.log(key);
    
}

console.log(programmer.hasOwnProperty('name'))
console.log(programmer.hasOwnProperty('writeCode'))
