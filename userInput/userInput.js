// Modo fácil = prompt do windows
// Modo profissional = HTML textbox

/*
let username;

username = window.prompt("Qual seu username? ")

console.log(`Olá ${username}`)

document.getElementById("username").textContent = username
*/

let username

document.getElementById("enviar").onclick = function() {
    username = document.getElementById("texto").value
    document.getElementById("titulo").textContent = `Olá ${username}`
}