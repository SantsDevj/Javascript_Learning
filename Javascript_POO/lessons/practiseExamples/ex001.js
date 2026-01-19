
const person ={
    name: 'André',
    age: 15,
    eyeColor: 'blue',


    //Methods
    showDetails: function(){
        console.log(`${this.name}\n${this.age}\n${this.eyeColor}`);
        
    }
}
person.showDetails()
