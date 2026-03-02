//Factory Function

const groceryList = (name, quantity) =>{
    return{
        name,
        quantity,
        display(){
            console.log(`${name} X ${quantity}`);
            
        }
    }
}

const returnGroceryList = groceryList('Rice', '150')

returnGroceryList.display()