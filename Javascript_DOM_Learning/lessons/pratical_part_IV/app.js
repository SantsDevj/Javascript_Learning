//parte IV do vídeo

//DOM manipulation


//reveal Event

const revealBtn = document.querySelector('.reveal_btn')

const hiddenContent = document.querySelector('.hidden_content')

const revealContent = () =>{
    if(hiddenContent.classList.contains('reveal_btn')){
        hiddenContent.classList.remove('reveal_btn')
    } else{
        hiddenContent.classList.add('reveal_btn')
    }
}

revealBtn.addEventListener('click', revealContent)

