function Programmer(name, preferredLang){
    this.name = name
    this.preferredLang = preferredLang


    this.writeCode = function(){
        console.log(`${this.name} writes ${this.preferredLang} code` );
        
    },
    this.drinkCoffee = function(){
        console.log(`${this.name} drinks coffee`);
        
    }
}

//Example
function add(num1, num2){
    return num1 + num2
}

const n = add;
console.log(n(12,21));

console.log(add.length);

const ProgrammerFunc = new Function('name', `
    
    this.name = name
    this.writeCode = function(){
        console.log('Code in JavaScript')
    }
        
`)

const programmer = new ProgrammerFunc(' Santos')

programmer.writeCode();