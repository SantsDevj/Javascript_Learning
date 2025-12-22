const carregar = () =>{
    const msg = document.querySelector('#msg')

    const img = document.querySelector('#imagem')

    const data = new Date()
    const hora = data.getHours()

    msg.innerHTML = `Agora são <strong>${hora} horas</strong>`
}