
function getDayInfo(num : number): string{

    if(num<1 || num>7){
        throw new Error("Please select the number between 1 to 7")
    }

    switch(num){
        case 1: 
            return "Monday"
        case 2: 
            return "Tuesday"
        case 3: 
            return "Wednesday"
        case 4:
            return "Thursday"
        case 5: 
            return "Friday"
        case 6:
            return "Saturday"
        case 7: 
            return "Sunday"
        default:
            throw new Error("Invalid day");         // for TS safety
    }
}

console.log(getDayInfo(1))

try {
    console.log(getDayInfo(9))
}catch(error){
    if(error instanceof Error){
        console.error(error.message)
    }
}
