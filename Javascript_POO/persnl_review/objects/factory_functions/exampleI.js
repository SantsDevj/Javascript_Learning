const person = (name, age, heigth) =>{
    return {
        name,
        age,
        heigth,

        makeBirthDay: function(){
            console.log(`${this.name} makes ${this.age++}`);
            heigth += 1.2
        },

        showStatus: function(){
            console.log(`Name: ${this.name};\nAge: ${this.age};\nHeight: ${this.heigth}cm.`);
            
        }
    }
}

const ps = person('João', 12, 1.75)
ps.makeBirthDay()
ps.showStatus()