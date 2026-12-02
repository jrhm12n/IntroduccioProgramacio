const prompt = require(`prompt-sync`) ();

let num = Number(prompt (`Dame un numero positivo: `))

let i = 1;
let suma = 0

while (i <= num) {
  //console.log(i + 1);
  suma += i
  i++;
}
console.log(`La suma es: ${suma}`)