class GroceryItem {
    constructor(name, quanty) {
        this.name = name
        this.quanty = quanty
    }

    display(){
        console.log(`${this.name} X ${this.quanty}`)
        
    }
}

module.exports = GroceryItem