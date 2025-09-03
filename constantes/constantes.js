// Variáveis que não podem mudar

const pi = 3.14
let raio
let circunferencia

raio = Number(raio)

circunferencia = 2 * pi * raio

document.getElementById("botao").onclick = function() {
   raio = document.getElementById("texto").value
   raio = Number(raio)
   circunferencia = 2 * pi * raio

   document.getElementById("resposta").textContent = `A circunferência é ${circunferencia} cm`
}