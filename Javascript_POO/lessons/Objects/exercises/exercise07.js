function GroceryItem (name, quantity){
    this.name =  name
    this.quantity = quantity

    this.display = () =>{
        console.log(`${this.name} x ${this.quantity}`);
        
    }
}

function GroceryList(){
    const items = [] //private array to  store items


    //Private Method
    const calculateTotalQuanty = function(){
        return items.reduce((total, item) => total + item.quantity, 0)
    }

    this.addItem = function(name, quanty){
        const item = new GroceryItem(name, quanty)
        items.push(item)
    }

    this.displayItems = function(){
        items.forEach(item => item.display())
    }

    this.getTotally = function(){
        return calculateTotalQuanty()
    }
}

const myList = new GroceryList()

myList.addItem('Dell Computer', 25)
myList.addItem('Mac Book', 50)

//myList.displayItems()

console.log(`Total Quantity: ${myList.getTotally()}` );
