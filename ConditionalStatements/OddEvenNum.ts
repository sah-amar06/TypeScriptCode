

function numCheck(num:number){
    if(num%2===0){
        console.log("Even Number:-", num)
    }else{
        console.log("Odd Number:-", num)
    }
}

numCheck(20)

function isEven(num:number):boolean {
    return num%2===0
}

let num = 22
let result = isEven(num)

if(result){
    console.log("Even number:-",num)
}else{
    console.log("Odd Number:- ", num)
}

function numCheckTernery(num : number):string{
    return  num%2===0 ? "Even Number:- " +num : "Odd Number: " +num
}
console.log(numCheckTernery(33))
