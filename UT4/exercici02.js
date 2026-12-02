const prompt = require(`prompt-sync`) ();

let numero = Number(prompt (`Dame un numero entero positivo: `))

for (let i = 1; i <= 10; i++) {
  console.log((numero) * (i));
}
