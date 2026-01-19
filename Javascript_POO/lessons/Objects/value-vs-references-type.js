//Lesson
//Primitive type passed by copy
let a = 10

let b = a

a = 20

console.log(a);
console.log(b);

//refrence type passed by reference
a ={value: 20}

b = a
a.value = 100

console.log(a);
console.log(b);


//Exercises