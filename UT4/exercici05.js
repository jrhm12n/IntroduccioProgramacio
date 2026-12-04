const prompt = require(`prompt-sync`) ();

let numero = Number(0)
let suma = Number(0)
let mitjana

while (0 == 0) {
  let nota = Number(prompt (`Introduce nota (-1 para salir): `))

  
  if (nota == -1) {
    break
  }
  numero++
  suma = suma + nota

}
mitjana = suma / numero

console.log(`Numero de notas: ${numero}`)
console.log(`Suma total: ${suma}`)
console.log(`Mitjana: ${mitjana}`)