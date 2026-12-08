const prompt = require('prompt-sync')();
const CONTRASENYA = "SMX2026"
while (true) {
    let cont = prompt("Introdueix la contrasenya: ")
    if (cont === CONTRASENYA) {
        console.log("Accés autoritzat!")
        break
    } else {
        console.log("Contrasenya incorrecta.")
    }
}