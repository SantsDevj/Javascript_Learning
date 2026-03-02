function mixin(target, ...sources){
    Object.assign(target, ...sources)
}

const canEat = {
    eat: function(){
        this.hunger--
        console.log(`${this.name} is eating`);

    }
}

const canWalk = {
    walk: function(){
        console.log(`${this.name} is walking`);
        
    }
}

const canCode = {
    code: function(){
        console.log(`${this.name} is coding!`);
        
    }
}

function Programmer(name){
    this.name = name
    this.hunger = 10 

}

//Mixin Functionalities into Programmer's prototype
//Object.assign(Programmer.prototype, canEat,canWalk, canCode)
mixin(programmer, canEat, canWalk, canCode)
const programmer = new Programmer('Stevelson')
console.log(programmer);

programmer.walk()
programmer.eat()
programmer.code()