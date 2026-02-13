const readline = require('readline');

let n = Math.floor(Math.random() * 100) + 1;


function juego(n_u) {
    let a = Math.abs(n - n_u);


    if (a == 0) {
        console.log("¡Felicidades! Adivinaste el número.");
        return true;
    } else if (a <= 5) {
        console.log("caliente");
    } else if (a <= 10) {
        console.log("tibio");
    } else {
        console.log("frio");
    }
    return false;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function preguntar() {
    rl.question('Ingresa un número entre 1 y 100: ', (input) => {
        let n_u = parseInt(input);
        if (isNaN(n_u) || n_u < 1 || n_u > 100) {
            console.log("Por favor, ingresa un número válido entre 1 y 100.");
            preguntar();
        } else {
            if (juego(n_u)) {
                rl.close();
            } else {
                preguntar();
            }
        }
    });
}


console.log("¡Bienvenido al juego de adivinanza! Adivina el número entre 1 y 100.");
preguntar(); 