//Object-Literal

const grocerylist = {
    name: 'Banana',
    quantity: 4,

    display(){
        console.log(`${this.quantity} x ${this.name}`);
    }
};

grocerylist.display();