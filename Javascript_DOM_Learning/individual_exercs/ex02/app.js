const content = document.querySelector('.main-content')

const btn = document.querySelector('button')
btn.addEventListener('mouseenter', () =>{
    btn.style.fontSize = '1.1em'
    btn.style.transition = '1s'
})

btn.addEventListener('mouseout', () =>{
    btn.style.fontSize = '14px'
    btn.style.transition = '1s'
})

content.addEventListener('click', (e) =>{
    const target = e.target

    if(target.matches('section')){
        target.style.color = 'white'
    }
})