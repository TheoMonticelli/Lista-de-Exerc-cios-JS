let horasTrabalhadas = parseInt(Math.random()*251);
let dependentes = parseInt(Math.random()*7);
let salarioBruto = (horasTrabalhadas * 168) + (dependentes * 80);
let descontoINSS = (salarioBruto * 0.085).toFixed(2) ;
let descontoIR = (salarioBruto * 0.05).toFixed(2)    ;
let salarioFinal = (salarioBruto - descontoINSS - descontoIR).toFixed(2) ;


console.log(horasTrabalhadas);
console.log(dependentes);
console.log(salarioBruto);
console.log(descontoINSS);
console.log(descontoIR);
console.log(salarioFinal);


document.getElementById('elSalarioBruto').textContent = `Sálario bruto = ${salarioBruto}`;
document.getElementById('elDescontoINSS').textContent = `Desconto do INSS = ${descontoINSS}`;
document.getElementById('elDescontoIR').textContent = `Desconto do IR = ${descontoIR}`;
document.getElementById('elSalarioFinal').textContent = `Sálario final = ${salarioFinal}`;
