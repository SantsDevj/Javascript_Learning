//class declaration are not hoisted
class Programmer{
    constructor(name, prefLang){
        this.name = name
        this.prefLang = prefLang
    }

    code(){
        console.log(`${this.name} is coding in ${this.prefLang}`);
    }
}

const MyProgrammer = class{
    constructor(name, prefLang){
        this.name = name
        this.prefLang = prefLang
    }

    code(){
        console.log(`${this.name} is coding in ${this.prefLang}`);
    }
}
const prog = new MyProgrammer('Steven', 'Ruby')
prog.code()

// works-> greet()

//function declaration
function greet(){
    console.log('Hello!');
    
}
//don't work -> sayBye()
//function expressions
const sayBye = () =>{
    console.log('See you!');
    
}