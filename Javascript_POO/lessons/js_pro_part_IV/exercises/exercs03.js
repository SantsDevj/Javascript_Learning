class GroceryItem{
    #name
    #quantity
    constructor(name, quantity){
        this.#name = name
        this.#quantity = quantity
    }
    
    displayItem(){
        return `Item: ${this.#name}. Quantity: ${this.#quantity} `

    }
}

class GroceryList{
    #item
    constructor(){
        this.#item =[]
    }
    //Public Method to add an item to the list
    addItem(name, quantity){
        const item = new GroceryItem(name, quantity)
        this.#item.push(item)
    }

    //Public method to remove an item to the list by
    removeItem(name){
        this.#item = this.#item.filter(item => !item.displayItem().includes(`Item: ${name}`))
    }

    // Public mehod to display all items in the list
    displayList(){
        return this.#item.map(item => item.displayItem()).join('\n')
    }
}

const groceryList = new GroceryList()
groceryList.addItem('Apples', 5)
groceryList.addItem('Bananas', 6)
console.log(groceryList.displayList())

groceryList.removeItem('Apple')
console.log(groceryList.displayList())
