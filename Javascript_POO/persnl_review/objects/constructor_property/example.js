function Programmer (name, prefLang){
    this.name = name
    this.prefLang = prefLang
}

const pro = new Programmer('Alex', 'Python')

console.log(pro.constructor);
