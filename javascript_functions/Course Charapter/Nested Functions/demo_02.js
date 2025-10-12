function outer(x){
    function inner(y= 10){
        return x + y;
    }
    return inner;
}
const outerReturn = outer(10);

console.log(outerReturn(2))