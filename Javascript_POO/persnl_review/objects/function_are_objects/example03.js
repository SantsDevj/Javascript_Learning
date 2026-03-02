const ProgrammerFunc = new Function('name', `
    this.name = name
    this.writeCode = function(){
        console.log('Code in javaScript')
    }
    
`)

const programmer = new ProgrammerFunc('Albaneser')
programmer.writeCode()