//DOM manipulation

//Colocando estilos sobre os elementos

//const title = document.querySelector('#maintitle')

//title.computedStyleMap.color = 'yellow'

const list_item = document.querySelectorAll('.item01')



//
//Criando elementos
const ul = document.querySelector('ul')
const li = document.createElement('li')


//Adding Elements

ul.append(li)

li.innerText = 'The X-men'

//Modify atributes
li.setAttribute('id', 'maintitle')
li.removeAttribute('id')

li.classList.add( 'item01')

console.log(li.classList.contains('item01'))

li.remove()