//Lesson
let numbers = [1,2,3,4,5,6,7,8,9,0]

for(const element of numbers){
    console.log(element);
    
}

const dog ={
    name: 'max',
    age: 5,
    skinColor:'Black'

}
console.log('================================');


for(const key in dog){
    console.log(dog[key]);
    
}
console.log('================================');
const  keys = Object.keys(dog)
for(const key of keys){
    console.log(key);
    
}
console.log('================================');

const values = Object.values(dog)

for(const value of values){
    console.log(value);
    
}
console.log('================================');
const entries = Object.entries(dog)

for (const entry of entries) {
   console.log(`Key: ${entry[0]} => value: ${entry[1]}`);
   
}
//Exercises