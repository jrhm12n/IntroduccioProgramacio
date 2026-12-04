const prompt = require(`prompt-sync`) ();

let numero = Number(0)
let suma = Number(0)
let mitjana

while (0 == 0) {
  let nota = Number(prompt (`Introduce nota (-1 para salir): `, -1))

  if (nota == -1) {
    break
  } else {
  numero++
  suma = suma + nota
  }
}
if (numero == 0) {
  console.log ("No se ha introducido ninguna nota: No se puede calcular mediana")
} else {
  mitjana = suma / numero
  console.log(`Numero de notas: ${numero}`)
  console.log(`Suma total: ${suma}`)
  console.log(`Mitjana: ${mitjana}`)
}