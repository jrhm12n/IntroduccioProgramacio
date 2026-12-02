const prompt = require(`prompt-sync`) ();

let X = prompt (`Pregunta?`, "Nada")

console.log (`La respuesta es ${X}`)

//let Str = "String"
//let Num = Numero

let Str = "1"
console.log (`Esto es texto`)
console.log (Str)

let Num = 1
console.log (`Esto es numero`)
console.log (Num)

console.log( Boolean("Hola sjsfjfoj") ); //true
console.log( Boolean (" ")); //Falso




let whi = 0;
while (whi < 3) {
  console.log(`While: Este bucle mira ${whi}`);
  whi++;
}

let dd = 0;
do {
  console.log(`Do: Este buvle es de ${dd}`);
  dd++;
} while (dd < 3);

for (let fr = 0; fr < 3; fr++) {
  console.log(`For:Este buvle es de ${fr}`);
}