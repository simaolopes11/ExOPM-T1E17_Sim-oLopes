let nome = prompt('nome')

const tituloPrincipal = document.getElementById('titulo')
tituloPrincipal.innerText = 'olá mundo' + nome

const texto = document.querySelectorAll('p')
const tituloSecundario = document.querySelector('h2')

function mostrarPrenda() {
    darPrenda = !darPrenda
    if (darPrenda == true) {
        prenda.style.display = 'inline'
    } else {
        prenda.style.display = 'none'
    }
}

tituloSecundario.addEventListener('click', function () {
    tituloSecundario.innerHTML = 'estamos quase no <i>natal</i>'
    mostrarPrenda()
})



tituloSecundario.addEventListener('dblclick', function () {
    tituloSecundario.innerHTML = '<i>Clica Nesta Prenda</i>'
})

tituloSecundario.addEventListener('dblclick', function () {
    tituloSecundario.innerHTML = '<i>Clica Nesta Prenda</i>'
    tituloSecundario.style.color = 'rgba(9, 137, 15, 1)'

})

const prenda = document.getElementById('prenda')
let darPrenda = false

