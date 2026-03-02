//Calling the Super Constructor

function Programmer(name, specialization){
    this.name = name
    this.specialization =  specialization
}

function FrontEndProgrammer(name, specialization, prefFramework){
    Programmer.call(this, name, specialization)
    this.prefFramework = prefFramework
}

const steven = new FrontEndProgrammer('Steven', 'Front-End', 'React')
console.log(steven.name);
console.log(steven.specialization);
console.log(steven.prefFramework);