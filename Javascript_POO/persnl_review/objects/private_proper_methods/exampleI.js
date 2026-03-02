function example(){
    const num = 5

    return function logNum(){
        console.log(num);
        
    }
}

const innerFucntion = example()
innerFucntion()