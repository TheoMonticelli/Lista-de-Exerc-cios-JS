let numero1 = parseInt(Math.random()*101);
let numero2 = parseInt(Math.random()*101);
let menor100;
let maior100;


document.getElementById('elNumero1').textContent = `Primeiro número sorteado: ${numero1}`;
document.getElementById('elNumero2').textContent = `Segundo número sorteado: ${numero2}`;


if (numero1 + numero2 <= 100){
    menor100 = (numero1 + numero2) * 3
    document.getElementById('elMenor100').textContent = `Soma menor ou igual a 100: (${numero1} + ${numero2}) x 3 = ${menor100}`;
}


else {
    maior100 = (numero1 + numero2) * 5
    document.getElementById('elMaior100').textContent = `Soma maior que 100: (${numero1} + ${numero2}) x 5 = ${maior100}`
}


console.log(numero1, numero2);
console.log(menor100, maior100);
