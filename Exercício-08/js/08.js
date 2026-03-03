let A = parseInt(Math.random()*101);
let B = parseInt(Math.random()*67);
let C = parseInt(Math.random()*21);
let X = parseInt(Math.random()*11);
let equaçao = A*(X**2) + (B*X) + C;


console.log(A);
console.log(B);
console.log(C);
console.log(X);


document.getElementById('elA').textContent = ` O valor de A é:  ${A} `;
document.getElementById('elB').textContent = ` O valor de B é:  ${B} `;
document.getElementById('elC').textContent = ` O valor de C é:  ${C} `;
document.getElementById('elX').textContent = ` O valor de X é:  ${X} `;
document.getElementById('elEquaçao').textContent = ` O resultado da equação é:  ${equaçao} `;
