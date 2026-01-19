// Lesson

function makeFunction(){
    let privateNum = 0


    function privateIncrement(){
        privateNum++
    }
    return {
        logNum: () => console.log(privateNum),
        increment: ()=>{
            privateIncrement()
            console.log('Incrementing');
            
        } 
    }
}

const {logNum, increment} = makeFunction()
logNum()
increment()
logNum()