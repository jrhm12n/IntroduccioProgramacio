const prompt = require(`prompt-sync`) ();
let i = 0
do { 
  let edad = Number(prompt (`Cual es tu edad? `))
  if (edad >= 16 && edad <= 100 ) {
    console.log("Edad registrada correctamente!")
    i++
  } else {
    console.log ("Edad incorrecta. Vuelve a probarlo")
  }
} while (i == 0)