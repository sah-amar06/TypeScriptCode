
//var: var has functional scope
//let & const : both have block scope


//Example 1: 

function varScope(){

    if(true){
        var greet = "Welocme!"
        console.log(greet)
    }
    console.log(greet)
}

varScope()


//Example 2: 

function blockScope(){

    if(true){

        let meet = "Hello!"
        const greet1 = "Bye"

        console.log(meet)
        console.log(greet1)
    }
   /*  console.log(meet)
    console.log(greet1) */
}
blockScope()



function scopeDifference(){


    if(true){

        var num1 = 10;
        let num2 = 20;
        const num3 =30;

        console.log(num1)
        console.log(num2)
        console.log(num3)
    }

    console.log(num1)       //functional scope
   /*  console.log(num2)       //num2 is not defined : block scope
    console.log(num3)       //num3 is not defined : block scope */
}
scopeDifference()