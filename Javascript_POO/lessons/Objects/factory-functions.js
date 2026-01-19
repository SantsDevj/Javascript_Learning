

/*Factory functions: 
We use factory function if we need to create multiple objects
    - returns new object, ensuring that the function has unique properties but shares the same methods
    - avoid code duplication andsimplifies Maintenance */

let programmer = {
    name: 'Santos',
    preferredLang: 'java',

    //Methods
    writeCode: function(){
        console.log(`${this.name} writes ${this.preferredLang} code.`);
        
    },
    drinkCoffe(){
        console.log(`${this.name} drinks coffee`);
        
    }
};

const createProgramer = (name, preferredLang) =>{

    return{
        name,
        preferredLang,
        writeCode(){
            console.log(`${this.name} writes ${this.preferredLang} code.`);
        },
        drinkCoffe(){
            console.log(`${this.name} drinks coffee`);
        }
    }
}

const newProgrammer = createProgramer('Alice', 'JavaScript')

newProgrammer.writeCode()
