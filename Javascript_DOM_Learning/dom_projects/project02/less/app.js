let openBtn = document.querySelector('.open-btn')
let modalConteiner = document.querySelector('#modal-conteiner')
let closeBtn = document.querySelector('#close-btn')

//Event Listeners

openBtn.addEventListener('click', () =>{
    modalConteiner.style.display = 'block'
})

closeBtn.addEventListener('click', () =>{
    modalConteiner.style.display = 'none'
})

window.addEventListener('click', (e) =>{
    if(e.target === modalConteiner){
        modalConteiner.style.display = 'none'
    }
})