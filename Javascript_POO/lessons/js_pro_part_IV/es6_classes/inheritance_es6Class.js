class Programmer{
    constructor(name){
        this.name = name
    }

    code(){
        console.log(`${this.name} start coding`);
        
    }
}

class FrontEndProgrammer extends Programmer{
    constructor(name, tools){
        //Call a superclass constructor with the na,e
        super(name)
        //Additional property
        this.tools = tools
    }

    code(){
        super.code() //Call the generic method from Programmer class
        console.log(`${this.name} codes with ${this.tools}`);
        
    }

    design(){
        console.log(`${this.name} also designs the user interfaces`);
        
    }
}

const frontEndDev = new FrontEndProgrammer('Steven', 'React')
frontEndDev.code()
frontEndDev.design()