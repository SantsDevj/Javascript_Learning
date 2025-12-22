const btn = document.querySelector('#btnAlternar')

btn.classList.add('btn')
btn.classList.add('btn-ativo')

console.log(btn.classList.contains('btn-ativo'));

btn.setAttribute('disabled', 'true')
