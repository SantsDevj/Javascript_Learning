console.log('Learning Modules...')
// import { sayHi, sayHello } from "./greeting.js"

const {sayHi, sayHello } = await import('./greeting.js')

const promises = Promise.all([
    await import('./greeting.js'),
    await import('../combine_exports/calc.js')
])

// console.log(promises);

promises.then(result =>{
    // console.log(result)
    console.log(result[0].sayHi())
    
})
