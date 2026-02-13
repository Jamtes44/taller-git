const readline = require('readline');

let number = Math.floor(Math.random() * 100) + 1;


function juego(numberuser) {
    let diference = Math.abs(number - numberuser);


    if (diference == 0) {
        console.log("¡Felicidades! Adivinaste el número.");
        return true;
    } else if (diference <= 5) {
        console.log("caliente");
    } else if (diference <= 10) {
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
        let numberuser = parseInt(input);
        if (isNaN(numberuser) || numberuser < 1 || numberuser > 100) {
            console.log("Por favor, ingresa un número válido entre 1 y 100.");
            preguntar();
        } else {
            if (juego(numberuser)) {
                rl.close();
            } else {
                preguntar();
            }
        }
    });
}


console.log("¡Bienvenido al juego de adivinanza! Adivina el número entre 1 y 100.");
preguntar(); 