function GroceryItem(name, quantity){
    this.name = name
    this.quantity = quantity

    this.display = function(){
        console.log(`${this.name} x ${this.quantity}`);
        
    }
}

const newItem = new GroceryItem('Apple', 25)

newItem.groceryAisle = 'Produce Section'


console.log(newItem);
