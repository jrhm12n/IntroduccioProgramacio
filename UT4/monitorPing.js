const prompt = require(`prompt-sync`)();
const MIN = 3
const MAX = 10
let Num
let perdidos = 0
let pingMin = 999999999999999
let pingMax = 0
let pingSuma = 0
let pingMit = 0
let calidad
console.log("=== MONITOR DE CONEXIÓ · NETLLEVANT ===")

do {
    Num = prompt("Quantes mesures vols fer (3-10)?: ", 11)
    if (Num > MAX || Num < MIN) {
        console.log("Has d'indicar un numero entre 3 i 10")
    } else {
        console.log("Funciona")
    }

} while (Num > MAX || Num < MIN)

for (let i = 1; i <= Num; i++) {
    let ms = Number(prompt(`Ping de la mesura ${i}: `,0))

    if (ms < 0) {
        i--
        console.log("El ping no put ser negatiu.")
    } else if (ms === 0) {
        perdidos++
        continue
    } else {
        pingSuma = pingSuma + ms

        if (ms > pingMax) {
            pingMax = ms
        } else if ((ms < pingMin) && (ms > 0)) {
            pingMin = ms
        }
    }
}
console.log(pingSuma)
pingMit = pingSuma / Num

console.log("--- RESULTATS ---")
console.log(`Paquetes enviados: ${Num}`)
console.log(`Paquets perduts: ${perdidos}`)
console.log(`Ping minim: ${pingMin} ms`)
console.log(`Ping maxim: ${pingMax} ms`)
console.log(`Ping mitjà: ${pingMit} ms `)
console.log(`Qualitat: ${calidad}`)