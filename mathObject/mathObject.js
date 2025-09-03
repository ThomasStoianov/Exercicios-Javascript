// Math = objeto interno que oferece métodos e propriedades 
// para lidar com números de forma mais fácil e eficiente

// Math.PI = retorna o valor de PI
console.log(Math.PI)

// Math.E = retorna o valor da constante e (base dos logaritmos naturais)
console.log(Math.E)

// Math.round() = arredonda um número para o inteiro mais próximo
console.log(Math.round(3.14)) // 3
console.log(Math.round(3.5)) // 4

// Math.floor() = arredonda um número para baixo, ou seja, para o maior inteiro menos ou igual ao número
console.log(Math.floor(3.9)) // 3
console.log(Math.floor(-3.1)) // -4

// Math.ceil() = arredonda um número para cima, ou seja, para o menos inteiro maior ou igual ao número
console.log(Math.ceil(3.1)) // 4
console.log(Math.ceil(-3.9)) // -3

// Math.abs() = retorna o valor absoluto (módulo) de um número
console.log(Math.abs(-10)) // 10
console.log(Math.abs(5)) // 5

// Math.max() e Max.min() = retorna o maior ou o menor número de um conjunto de valores
console.log(Math.max(10, 20, 30)) // 30
console.log(Math.min(10, 20, 30)) // 10

// Math.random() = retorna um número aleátorio entre 0 (inclusivo) e 1 (exclusivo)
console.log(Math.random()) // EX: 0.58894...

// Retorna um número aleátorio entre 0 e 100
const randomNumber = Math.floor(Math.random() * 100) + 1
console.log(randomNumber)

// Math.pow(base, expoente) = retorna o valor de base elevado à potência expoente
console.log(Math.pow(2,3)) // 8 (2^3)

// Math.sqrt() = retorna a raiz quadrada
console.log(Math.sqrt(9)) // 3

// Math.sin(), Math.cos() e Math.tan() = retorna o seno, cosseno e tangente de um ângulo
console.log(Math.sin(Math.PI / 2)) // 1 (senho de 90)
console.log(Math.cos(0)) // 1 (cosseno de 0)
console.log(Math.tan(Math.PI / 4)) // 1 (tangente de 45)

// Math.trunc() = retorna a parte inteira de um número, removendo qualquer valor decimal
console.log(Math.trunc(4.9)) // 4
console.log(Math.trunc(-4.9)) // -4

// Math.sign() = retorna o sinal de um número, indica se ele é positivo, negativo ou zero
// 1: se o número for positivo ou positivo zero
//-1: se o número for negativo
// 0: se o número for zero(considerando tanto 0 quanto -0)
// NaN: se valor fornecido não for um número ou não puder ser convertido para um número
console.log(Math.sign(10)) // 1
console.log(Math.sign(-8)) // -1
console.log(Math.sign(0)) // 0
