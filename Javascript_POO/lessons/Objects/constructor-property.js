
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


const newProgrammer = new Programmer('Aldwin', 'Python')

newProgrammer.writeCode()

console.log(newProgrammer.constructor);
