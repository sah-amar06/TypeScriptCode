
/**
 * If the given condition is true, then the code written inside the if block will be execute.
 * If the given condition is false, then the if block will be skipped.
 */


function elegibilityCheck(age:number){
    if(age>=18){
        console.log("Eligile for Voting:-", age)
    }

}

elegibilityCheck(17)
elegibilityCheck(18)
elegibilityCheck(19)