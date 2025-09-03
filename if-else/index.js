// IF, ELSE IF, ELSE

document.getElementById("enviar").onclick = function() {
    let age = document.getElementById("idade").value
    age = Number(age)

    if(age >= 100) {
        document.getElementById("resposta").textContent = "Você é muito velho"
    }
    else if (age == 0) {
        document.getElementById("resposta").textContent = "Idade inválida"
    }
    else if (age >= 18) {
        document.getElementById("resposta").textContent = "Bem-vindo!"
    }
    else if (age < 0) {
        document.getElementById("resposta").textContent = "Idade não pode ser negativa"
    }
    else {
        document.getElementById("resposta").textContent = "Você deve ter 18+ para entrar nesse site"
    }
}