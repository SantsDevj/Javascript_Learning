//Property Description

let person = {
    name: 'Santos'
}

Object.defineProperty(person, 'name', {
    writable: false,
    enumerable: false,
    configurable: true
})

for(let key in person){
    console.log(key);

}

//let objectBase = Object.getPrototypeOf(person)

//const propertyDesc = Object.getOwnPropertyDescriptor(objectBase, 'toString')

//console.log(propertyDesc);
