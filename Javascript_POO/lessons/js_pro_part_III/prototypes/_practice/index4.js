//Avoid Extending the Built-in Objects


function shuffleArray(array){
    //Shuffle logic here
    return array
}
const array = []
const shuffledArray = shuffleArray(array)

if(typeof Array.prototype.shuffle !== 'function'){
    Array.prototype.shuffle = function(){
        //Implementation of a shuffle method
        console.log('shuffle');
    }
}