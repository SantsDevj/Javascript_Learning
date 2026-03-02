function GroceryList (name, quantity){
    this.name =  name
    this.quantity = quantity

    this.display = () =>{
        console.log(`${this.name} x ${this.quantity}`);
        
    }
}

const newItem = GroceryList('Pineapple', 23)

function calculatePrice(groceryList, price){
    return price * groceryList.quantity 
}


const performCalculation = calculatePrice

console.log(performCalculation(newItem, 0.25));
