class GroceryItem{
    constructor(name, quantity){
        this.name = name
        this.quantity = quantity
    }

    display(){
        console.log(`${this.name} X ${this.quantity}`);
        
    }

    static compareQuantity(item1, item2){
        if(item1.quantity > item2.quantity){
            console.log(`${item1.name} has more quantity than ${item2.name}`);
            
        }
        if(item1.quantity < item2.quantity){
            console.log(`${item2.name} has more quantity than ${item1.name}`);
        } else{
            console.log(`${item1.name} and ${item2.name} have the same quantity`);
            
        }
    }
    
}
const item01 = new GroceryItem('Banana', 23)
const item02 = new GroceryItem('Pineapple', 50)

GroceryItem.compareQuantity(item01, item02)