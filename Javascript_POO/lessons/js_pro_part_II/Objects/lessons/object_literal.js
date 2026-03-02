let programmer = {
    name: 'Santos',
    preferredLang: 'java',

    //Methods
    writeCode: function(){
        console.log(`${this.name} writes ${this.preferredLang} code.`);
        
    },
    drinkCoffe(){
        console.log(`${this.name} drinks coffee`);
        
    }
};

programmer.writeCode()
programmer.drinkCoffe()