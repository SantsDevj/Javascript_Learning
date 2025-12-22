window.addEventListener('click', () =>{
    console.log('Window')
}, false)
document.addEventListener('click', () =>{
    console.log('Document')
}, false)

document.querySelector('.div01').addEventListener('click', () =>{
    console.log('DIV-01')
}, false)

document.querySelector('.div02').addEventListener('click', (e) =>{
    console.log('DIV-02')
    e.stopPropagation()
}, false)

document.querySelector('.button').addEventListener('click', (e) =>{
    e.preventDefault()
    console.log(e.target.innerText = 'clicked')
}, false)