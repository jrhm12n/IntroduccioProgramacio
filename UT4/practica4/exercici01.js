const prompt = require(`prompt-sync`) ();

let i = Number(prompt (`Dame un nombre entero? `))

for (; i >= 0; i--) {
  console.log(`En ${i}`);
}
console.log ("La clase comienza ahora")