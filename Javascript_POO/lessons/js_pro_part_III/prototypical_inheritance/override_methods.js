function Programmer(name){
    this.name = name
}

Programmer.prototype.code = function(){
    console.log(`${this.name} starts coding`);
    
}

function FrontEndProgrammer(name){
    Programmer.call(this, name)
}

function BackEndProgrammer(name){
    Programmer.call(this, name)
}

function extend(Child, Parent){
    Child.prototype = Object.create(Parent.prototype)
    Child.prototype.constructor = Child
}

extend(FrontEndProgrammer, Programmer)

//here is the implementation of method overriding
FrontEndProgrammer.prototype.code = function(){
    Programmer.prototype.code.call(this)
    console.log(`${this.name} is coding in HTML/CSS/javaScript`);
    
}

const nick = new FrontEndProgrammer('Nick')
nick.code()