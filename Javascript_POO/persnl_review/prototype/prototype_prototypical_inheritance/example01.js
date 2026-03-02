let user = {
    name: 'Santos',
    surname: 'Eduardo',
    email: 'santoseduardojuniors@gmail.com',
    isActive: true,

    //Set full name
    set fullname(value){
        [this.name, this.surname] = value.split(' ')
    },
    get fullName(){
        return `${this.name} ${this.surname}`
    },

    login(){
        console.log('Logged in');
        
    },
    logout(){
        console.log(`Logged out`);
        
    }
}


let admin = {
    __proto__:user,
    isAdmin: true,
    manageUsers(){
        console.log(`${this.fullName} is managing users`);
        
    }
}


for(let key in admin){
    const isOwn = admin.hasOwnProperty(key)
    if(isOwn){
        console.log(`Own: ${key}`)
        
    } else{
        console.log(`Inherited: ${key}`)
        
    }
}
const userA = admin

