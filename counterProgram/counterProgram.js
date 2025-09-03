
// Counter Program

let numero

document.getElementById("decrescimo").onclick = function() {
    numero = document.getElementById("numero").textContent
    numero = Number(numero)
    numero--
    document.getElementById("numero").textContent = numero
}

document.getElementById("reiniciar").onclick = function() {
    numero = document.getElementById("numero").textContent 
    numero = Number(numero)
    numero = 0
    document.getElementById("numero").textContent = numero
}

document.getElementById("aumentar").onclick = function() {
    numero = document.getElementById("numero").textContent
    numero = Number(numero)
    numero++
    document.getElementById("numero").textContent = numero
}