class Programmer{
    constructor(name){
        this.name = name
    }

    work(){
        console.log(`${this.name} is solving problems`);
        
    }

}
class FrontEndProgrammer extends Programmer{
    constructor(name) {
        super(name) //Initialize the base class part of the object

    }
    work(){
        super.work(); //Call the base class method
        console.log(`${this.name} is also designing and implementing UI components`)
        
    }
}

const steven = new FrontEndProgrammer('Santos')
steven.work()