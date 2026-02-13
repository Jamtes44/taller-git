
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
