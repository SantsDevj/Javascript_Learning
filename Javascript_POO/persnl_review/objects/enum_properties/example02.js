//To iterate over objects, we use for-in

const dog ={
    name: 'Billy',
    age: 5,
    skinColor: 'blue'
}

for(const keys in dog){
    console.log(keys);
    
}

//Enumerating keys,  values and entries
const keys = Object.keys(dog)
for(const key of keys){
    console.log(key);
    
}

const values = Object.values(dog)
for(const val of values){
    console.log(val);
    
}

const entries = Object.entries(dog)
for(const entry of entries){
    console.log(`Key: ${entry[0]} => value: ${entry[1]}`);
    
}