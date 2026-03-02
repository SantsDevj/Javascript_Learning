function bankAccount(balance){
    
    let balance = balance

    let amount = (amount) =>{
        if(amount < 0){
            console.log(`Error! you amount is above 0`);
        } else{
            return amount
        }
    }
    //Public Methods
    this.deposit = () =>{
        balance += amount()
    }

    this.withdraw = () =>{
        if(amount() > balance){
            console.log(`Cannot withdraw Money. Your balance is ${balance}`);
            
        } else{
            balance -= amount()
        }
    }

    this.getbalance = () =>{
        return balance
    }
}