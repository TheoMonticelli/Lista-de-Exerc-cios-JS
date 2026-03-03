let peso = parseInt(Math.random()*201);
let pesoPerdido = peso - (peso * 0.2);
let pesoGanho = peso + (peso * 0.2);


console.log(peso);
console.log(pesoPerdido, pesoGanho);


document.getElementById('elPeso').textContent = `Peso: ${peso} kg`;
document.getElementById('elPesoPerdido').textContent = `Peso após emagrecer 20%:  ${pesoPerdido} kg`;
document.getElementById('elPesoGanho').textContent = `Peso após engordar 20%:  ${pesoGanho} kg`;
