let numeroSorteado = parseInt(Math.random()*1001);

let sucessor = numeroSorteado + 1;
let antecessor = numeroSorteado -1;
let dobro = numeroSorteado * 2;
let metade = numeroSorteado / 2;

console.log(numeroSorteado);
console.log(sucessor, antecessor, dobro, metade);


document.getElementById('elNumeroSorteado').textContent = ` Número Sorteado = ${numeroSorteado} `;
document.getElementById('elSucessor').textContent = `Sucessor = ${sucessor}`;
document.getElementById('elAntecessor').textContent = ` Antecessor = ${antecessor} `;
document.getElementById('elDobro').textContent = ` Dobro = ${dobro} `;
document.getElementById('elMetade').textContent = ` Metade = ${metade} `;