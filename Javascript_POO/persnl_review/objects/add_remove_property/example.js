const person = {
    name: ' Antony'
}

console.log(person);

person.prefFood = ' Banana'
console.log(person);

person['prefSport'] = 'Basketball'
console.log(person);


delete person.prefSport
console.log(person);

person.eat = function(){
    console.log(`${this.name} eats ${this.prefFood}`);
    
}
person.eat()
