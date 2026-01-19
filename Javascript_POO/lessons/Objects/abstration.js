//Lesson
function Programmer(name, prefLang){
    this.name = name
    this.prefLang = prefLang

    //public Method
    this.writeCode = function(){
        console.log(`${this.name} writes ${this.prefLang} code`);
        
    }

    //private method
    const drinkCoffe = function(){
        console.log(`${this.name} drinks coffee`);
        
    }.bind(this)

    //public Method
    this.startDay = function(){
        drinkCoffe()
    }
}

const programmerNew = new Programmer('Santos', 'JavaSccript')

programmerNew.writeCode()
programmerNew.startDay()

//Exercises