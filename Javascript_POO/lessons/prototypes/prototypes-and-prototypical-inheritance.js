let user = {
    name: 'Santos',
    surname: 'Eduardo',
    email: 'SantosEduardo@gmail.com',
    isActive: true,

    //user.fullName = 'Arnold Swag'
    set fullName(value){
        [this.name, this.surname] = value.split(' ')
    },

    get fullName(){
        return `${this.name} ${this.surname}`
    },

    login(){
        console.log(`${this.fullName} logged in`);
        
    },
    logout(){
        console.log(`${this.fullName} logged out`);
        
    }
}

let admin = {
    __proto__: user,
    isAdmin: true,
    manageUser(){
        console.log(`${this.fullName} is managing users.`);
        
    }
}

let guest = {
    __proto__: user,

    isGuest: true,
    browseContent(){
        console.log(`${this.fullName} is browsing content`);
        
    }
}

let supperAdmin ={
    __proto__:admin,
    isSupperAdmin: true,
    manageAdmins(){
        console.log(`${this.fullName} is managing admins`);
        
    }
}

/*admin.fullName = 'Schwolz Wilson'
console.log(admin.fullName);
console.log(user.fullName);*/


/*for(let key in admin){
    console.log(key);
    
}*/

//console.log(Object.keys(admin));

const programmerPrototype = {
    writeCode: function(){
        console.log(`Writing code in ${this.prefLang}`); 
    },
    drinkCoffe: () =>{
        console.log('Drinking coffe');
        
    }
}

function Programmer(name, prefLang){
    let privatename = name
    this.prefLang = prefLang
    Object.defineProperties(this, {
        'name': {
            get: () =>{
                return privatename
            }, 
            set: (newName) =>{
                privatename = newName
            }
        }
    })

    //Inherit common behavior
    Object.setPrototypeOf(this, programmerPrototype)
}

const isProgrammer = new Programmer('John', 'JavaScript')
isProgrammer.writeCode()
isProgrammer.drinkCoffe()

console.log(isProgrammer.name);
isProgrammer.name = 'Alexandro'

console.log(isProgrammer.name);

