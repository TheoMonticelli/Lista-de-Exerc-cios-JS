let calcasVendidas = parseInt(Math.random()*201);
let salario = 1500 + (35*calcasVendidas);


console.log(calcasVendidas);
console.log(salario);


document.getElementById('elCalcasVendidas').textContent = ` Número de calças vendidas: ${calcasVendidas} `;


document.getElementById('elSalario').textContent = `Salário Final: R$ ${salario} `;
