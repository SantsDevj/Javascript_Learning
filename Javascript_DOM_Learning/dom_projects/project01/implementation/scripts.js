const vers = document.querySelector('.vers_cont')
const refBibl = document.querySelector('.ref_bibl')
const btnVers = document.querySelector('.btn-vers')

const textosBibl = [{
    texto: `Ninguém te poderá resistir, todos os dias da tua vida: como fui com Moisés, assim serei contigo; não te deixarei nem te desampararei`,
    vers: `Josué Capítulo 1 : versículo 5`,
},{
    texto: `Tão somente esforça-te e tende bom ânimo, para teres o cuidado de faze conforme a toda lei que que meu servo Moisés te ordenou; dela não te desvies, nem para a direita, nem para a esquerda, para que prudentemente te conduzas por onde quer que andares`,
    vers: `Josué Capítulo 1 : versículo 7`,
},{
    texto: `Ele me invocará, e eu lhe responderei; estarei com ele na angústia; dela o retirarei, e o glorificarei`,
    vers: `Salmos Capítulo 91 : versículo 7`,
},{
    texto: ``,
    vers: ``,
}, {
    texto: ``,
    vers: ``,
}, {
    texto: ``,
    vers: ``,
}]

btnVers.addEventListener('click', () =>{
    let randomVers = Math.floor(Math.random() * textosBibl.length)

    vers.innerText = textosBibl[randomVers].texto
    refBibl.innerText = textosBibl[randomVers].vers

})