function bankAccount(iniBalance){

    let balance = iniBalance;
    
    //private Method to validate ammount
    const isValidAmmount = (ammount) =>{
        return typeof ammount === 'number' && ammount > 0
    }


    //public method to deposit money
    this.deposit = (ammount) => {
        if(isValidAmmount(ammount)){
            balance += ammount
            console.log(`Deposited: ${ammount}`);
            
        } else{
            console.log(`Invalid deposit ammount`);
            
        }
    }

    //public method to withdraw money

    this.withdraw = (ammount) =>{
        if(isValidAmmount(ammount)){
            if(ammount <= balance){
                balance -= ammount;
                console.log(`Withdrew: ${ammount}`);
            } else{
                console.log('Insufficient Funds');
                
            }
        }else{
            console.log('Invalid withdraw money');
        }
    }

    //public method to get balance
    this.getBalance = () =>{
        return balance
    }
}


const bank = new bankAccount(1000)
bank.deposit(50)
bank.withdraw(300)
console.log(bank.getBalance());

