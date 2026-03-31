let peso = Number(prompt("insira seu peso"))
let altura = Number(prompt("insira sua altura"))

let imc = peso / (altura * altura)

if (imc < 18.5) {
    alert ("Abaixo do peso")
} else if (imc >= 18.5 && imc <= 24.9) {
    alert("Sobrepeso")
} else {
    alert ("Obesidade")
}