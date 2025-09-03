// Random Number Generator

let randomNumber;

document.getElementById("numeroAleatorio").onclick = function() {
    randomNumber = document.getElementById("numero").textContent
    randomNumber = Number(randomNumber)
    randomNumber = Math.floor(Math.random() * 100) + 1
    document.getElementById("numero").textContent = randomNumber
}

document.getElementById("reiniciar").onclick = function() {
    randomNumber = document.getElementById("numero").textContent
    randomNumber = Number(randomNumber)
    randomNumber = 0 
    document.getElementById("numero").textContent = randomNumber
}