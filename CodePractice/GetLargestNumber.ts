

function getLargestNum(num1 : number, num2 : number){

    if(num1 == num2){
        console.log("Both are equal")
    }else if(num1> num2){
        console.log("num1 is greater then num2")
    }else{
        console.log("Num2 is greater than num1")
    }
}



getLargestNum(10, 10)


function getLargestNumUsingTernary(num1 : number, num2 : number) : string{

    return num1 == num2 ? "Both are equal"
    : num1>num2 ? "num1 is greater than num2": "num2 is greater than num1"
}

console.log(getLargestNumUsingTernary(10, 22))