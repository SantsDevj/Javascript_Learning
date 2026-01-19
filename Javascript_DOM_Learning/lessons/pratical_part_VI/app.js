//Event Delegation

/*document.querySelector('#football').addEventListener('click', (e) =>{
    console.log('Football is clicked');
    
    const target = e.target

    if(target.matches('li')){
        target.style.backgroundColor = 'lightgray'
    }
})

document.querySelector('#basketball').addEventListener('click', (e) =>{
    console.log('basketball is clicked');
    
    const target = e.target

    if(target.matches('li')){
        target.style.backgroundColor = 'lightgray'
    }
})
document.querySelector('#boxing').addEventListener('click', (e) =>{
    console.log('boxing is clicked');
    
    const target = e.target

    if(target.matches('li')){
        target.style.backgroundColor = 'lightgray'
    }
})
document.querySelector('#tennis').addEventListener('click', (e) =>{
    console.log('tennis is clicked');
    
    const target = e.target

    if(target.matches('li')){
        target.style.backgroundColor = 'lightgray'
    }
})
document.querySelector('#golf').addEventListener('click', (e) =>{
    console.log('golf is clicked');
    
    const target = e.target

    if(target.matches('li')){
        target.style.backgroundColor = 'lightgray'
    }
})*/


document.querySelector('#sports').addEventListener('click', (e) =>{
    console.log(e.target.getAttribute('id') + ' is clicked');
    
    const target = e.target
    if(target.matches('li')){
        target.style.backgroundColor = 'lightgray'
    }
})

const sports = document.querySelector('#sports')

const newSport = document.createElement('li')

newSport.innerText = 'Rugby'

newSport.setAttribute('id', 'rugby')
sports.append(newSport)