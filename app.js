const imagemJulieta = document.getElementById('julieta')
const imagemLalaland = document.getElementById('lalaland')
const imagemWalle = document.getElementById('walle')
const imagemMiranha = document.getElementById('miranha')

const titulo2 = document.getElementById('titulo2')
const tituloSinopse = document.getElementById('tituloSinopse')
const sinopse = document.getElementById('sinopse')

const info1 = document.getElementById('info1')
const info2 = document.getElementById('info2')
const info3 = document.getElementById('info3')
const info4 = document.getElementById('info4')

function mostrarInformacao() {
    mostrarInformacao = !mostrarInformacao
    if (mostrarInformacao == true) {
        info1.style.display = 'inline'
    } else {
        info1.style.display = 'none'
    }
}

info1 = false
info2 = false
info3 = false
info4 = false