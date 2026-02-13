const readline = require('readline');

let number = Math.floor(Math.random() * 100) + 1;


function juego(numberuser) {
    let diference = Math.abs(number - numberuser);


    if (diference == 0) {
        console.log("Eres la monda mano, ve y haz un chance.");
        return true;
    } else if (diference <= 5) {
        console.log("Caliente como el catatumbo");
    } else if (diference <= 10) {
        console.log("Tibio como rolo bailando champeta");
    } else {
        console.log("Mas frio que el medellin");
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
            console.log("Papi yo hablo en chino o que, ingresa un número entre 1 y 100.");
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


console.log("Adivina el número version colombia");
preguntar(); 