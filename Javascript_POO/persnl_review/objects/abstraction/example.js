function Programmer (name, prefLang){
    this.name = name
    this.prefLang = prefLang


    //public method
    this.writeCode = function(){
        console.log(`${this.name} writes ${this.prefLang} code`);
        
    }

    //private method 
    const drinkCoffe = function(){
        console.log(`${this.name} is drinking coffe`);
        
    }.bind(this)

    //public method
    this.startDay = function(){
        drinkCoffe()
    }
}