function GroceryItem(name, quantity){
    this.name = name
    this.quantity = quantity

    this.display = function(){
        console.log(`${this.name} x ${this.quantity}`);
        
    }
}

const newItem = new GroceryItem('Apple', 25)

console.log('================================');
console.log('Vendo as Chaves (Keys)');

const keys = Object.keys(newItem)
for(const key of keys){
    console.log(key);
}
console.log('================================');
console.log('Vendo os Valores (Values)');

const value = Object.values(newItem)
for(const val of value){
    console.log(val);
}
console.log('================================');
console.log('Vendo as Entradas (Entries)');

const entry = Object.entries(newItem)
for(const entries of entry){
    console.log(entries);
}
