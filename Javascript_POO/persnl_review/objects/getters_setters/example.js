function Programmer(name){
    let newname = name

    Object.defineProperties(this, {
        'name': {
            get: function(){
                return newname
            },
            set: function(nm){
                name = nm
            }
        }
    })

    this.showName = function(){
        console.log(`This is your name: ${name}`);
        
    }
}

const nms = new Programmer(' Santos')
console.log(nms.name);
nms.name = 'John'
nms.showName()
