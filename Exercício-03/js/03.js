let celsius = parseInt(Math.random()*101);
let fahrenheit = (9 * celsius/5) + 32;  


console.log(celsius, fahrenheit);


document.getElementById('elCelsius').textContent = ` Temperatura em graus celsius: ${celsius} `;
document.getElementById('elFahrenheit').textContent = ` Temperatura em graus fahrenheit: ${fahrenheit}`;