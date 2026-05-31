

function checkUpperCase(char: string) :string{

    if(char=== char.toUpperCase()){
        return "Given character is an Upper case"
    }else {
        return "Given Character is not an Upper Case Character"
    }
}


console.log(checkUpperCase('A'))


