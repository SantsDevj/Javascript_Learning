//Lesson

function Programmer(name, prefLang){
    let privateName = name

    //public property
    this.prefLang = prefLang

    //public Method
    this.writeCode = () =>{
        console.log(`${privateName} Codes in ${this.prefLang}`);
        
    }

    //private method
    let drinkCoffee = () =>{
        console.log(`Gulp`);
        
    }

    //public method that use closure

    this.startDay = () =>{
        drinkCoffee()
    }
}


const programmerNew = new Programmer('John', 'Kotlin')

programmerNew.writeCode()
programmerNew.startDay()