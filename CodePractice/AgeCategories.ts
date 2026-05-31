let personAge: number =1;

if(personAge<=18){
    console.log("Minor")
}else{
    console.log("Adult")
}


console.log("*******Using Ternary Operator********")

console.log(personAge <=18 ? "Minor": "Adult")



function getPersonCategory(age: number):string{
        return age<=18 ? "Minor" : "Adult";
}
let category:string = getPersonCategory(10)
console.log(category)