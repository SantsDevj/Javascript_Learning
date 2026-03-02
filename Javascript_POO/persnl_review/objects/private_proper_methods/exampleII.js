function makeFunction(){
    let privatenum = 0

    function privateNumIncre(){
        privatenum++
    }

    return {
        logNum: () => console.log(privatenum),
        increment: () =>{
            privateNumIncre()
            console.log('Incremented');
            
        }
        
    }
}

const {logNum, increment} = makeFunction()

logNum()
increment()
logNum()