function Programmer(name, prefLang){
    //private properties
    let privateName = name

    Object.defineProperties(this, {
        'name': {
            get: () =>{
                return privateName
            },
            set: (newName) =>{
                if(!newName){
                    console.log('name cannot be empty');
                    return
                }
                privateName = newName
            }
        }
    })

    //public properties
    this.prefLang = prefLang

    //public Method
    this.writeCode = function(){
        console.log(`${this.name} writes ${this.prefLang} code`);
        
    }

    //private method
    const drinkCoffe = function(){
        console.log(`Gulp...`);
        
    }

    //public Method
    this.startDay = function(){
        drinkCoffe()
    }
}

const programmer = new Programmer('Santos', 'PHP')

console.log(programmer.name);
programmer.name = ''
console.log(programmer.name);

