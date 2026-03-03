let numero = parseInt(Math.random()*101);
let par;
let impar;


document.getElementById('elNumero').textContent = `Número = ${numero} `;


if (numero % 2 === 0 ){
    par = numero ** 2
    document.getElementById('elPar').textContent = `O número ao quadrado = ${par}`
}


else {
    impar = numero ** 3
    document.getElementById('elImpar').textContent = `O número ao cubo = ${impar}`
}


console.log(numero, par, impar);
