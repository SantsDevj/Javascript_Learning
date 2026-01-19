//Lesson

const person ={
    name: 'Santos'
}

console.log(person);

person.favFood = 'Banana'

console.log(person);

person['favHobbie'] = 'Coding'

console.log(person);

delete person.favFood
console.log(person);


person.eat = function(){
    console.log(`${this.name} are eating food!`);
}

person.eat()
