let petString = 'james has a bird'
let petRegex = /dog|cat|bird|fish/
let result = petRegex.test(petString)

console.log(result)
