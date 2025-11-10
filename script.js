/*Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo oppure in console la bici con peso minore.
*/

const parcoBici = [
{nome:"bianchi", peso:20}, //----> parcoBici[0]
{nome:"lombardo", peso:11}, //----> parcoBici[1]
{nome:"fina", peso:11} //----> parcoBici[2]
];


//imposto la prima bici come la più leggera
let biciLeggera = [parcoBici[0]]; //---> un array con all'interno il primo oggetto


//scorro col ciclo for tutti gli oggetti presenti all'interno dell'array
for(i=1; i<parcoBici.length; i++){
let curBici = parcoBici[i] //--->oggetto


//condizione se il peso dell'oggetto[i] dell'array è minore della prima bici allora la nuova bici leggera sa
if(curBici.peso<biciLeggera[0].peso){
    biciLeggera = [curBici]
}
else if(curBici.peso === biciLeggera[0].peso){
    biciLeggera.push (curBici)
}

}

for(let i=0; i<biciLeggera.length; i++){
    curBiciLeggera = biciLeggera[i]
console.log("le bici leggere sono " + curBiciLeggera.nome + " con un peso di " + curBiciLeggera.peso)}



