//var : Re-declaration is allowed

var user1 = "Amar";
var user1 = "Roshni";

console.log(user1)


//let : Re-Declaration is not allowed]

let country = "India"
//let country = "Hindustan"       /Cannot redeclare block-scoped variable 'country'.

country = "USA" //Re-initialization

//const : Re-Declaration is not allowed

const planet = "Earth"
/* const planet = "Mars"       //Cannot redeclare block-scoped variable 'planet'

planet = "Jupiter";         //Cannot assign to 'planet' because it is a constant */


