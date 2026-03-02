//Constructor Functions

function GroceryList (name, quantity){
    this.name =  name
    this.quantity = quantity

    this.display = () =>{
        console.log(`${this.name} x ${this.quantity}`);
        
    }
}

const newItem = new GroceryList('Strawberry', 12)

newItem.display()