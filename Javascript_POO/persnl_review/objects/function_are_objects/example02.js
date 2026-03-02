function Programmer(name, prefLang){
    this.name = name
    this.prefLang = prefLang
    this.writeCode =  function(){
        console.log('Code in javaScript');
        
    }
}

console.log(Programmer.length);
console.log(Programmer.constructor)
