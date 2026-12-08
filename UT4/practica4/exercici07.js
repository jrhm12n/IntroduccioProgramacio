const prompt = require('prompt-sync')();
let i = 0
do {
    console.log()
    console.log(`==== NETlLEVANT ====`)
    console.log("1. Consultar ordinadors")
    console.log("2. Consultar periferics")
    console.log("3. Consultar serveis tecnics")
    console.log("0. Sortir")
    i = Number(prompt("Tria una opció: ",5))

    switch (i) {
        case 1:
            console.log("Has seleccionat ordinadors.")
            prompt("Pulse [ENTER]")
            break
        case 2:
            console.log("Has seleccionat periferics.")
            prompt("Pulse [ENTER]")
            break
        case 3:
            console.log("Has seleccionat serveis tecnics.")
            prompt("Pulse [ENTER]")
            break
        case 0:
            break
        default:
            console.log("Opció no valida.")
            prompt("Pulse [ENTER]")
    }
} while (i !== 0)
console.log(`Gracies per visitar NETLLEVANT!`)