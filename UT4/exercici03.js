const prompt = require(`prompt-sync`) ();

let positivo = 0
let negativo = 0
let zeros = 0

for (let i = 1; i <= 10; i++) {
    let num = Number(prompt ("Dame un numero: ", 0))
    if (num > 0) {
        positivo++
    } else if (num === 0) {
        zeros++
    } else if (num < 0) {
        negativo++
    }
}
console.log(`Hay ${positivo} positivos`)
console.log(`Hay ${negativo} negativos`)
console.log(`Hay ${zeros} zeros`)