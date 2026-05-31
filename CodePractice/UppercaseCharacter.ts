let char:string = 'A'

if(char=== char.toUpperCase()){

    console.log("Given character is an Uppercase character: ", char)
}



/**
 * /[A-Z]/:- Matches Uppercase character
 * /[a-z]/:- Matches lowercase character
 * test(char): Returns true/false
 */
if(/[A-Z]/.test(char)){
    console.log("Uppercase character: ", char)
}else if(/[a-z]/.test(char)){
    console.log("lowercase characte: ", char)
}else{
    console.log("Not an alphabet: ", char)
}


/**
 * But here is a problem with the above code. The regular expression(/[A-Z]/) will also return
 * true for the String like "ABC" or "A1".
 * Because, it checks contains, not exactly one character.
 */



//Improved Code

/**
 * /^[A-Z]$/ :- Check Exactly one uppercase
 */
char = "ABC"

if(/^[A-Z]$/.test(char)){
    console.log("Uppercase character: ", char)
}else if(/^[a-z]$/.test(char)){
    console.log("Lowercase character: ", char)
}else{
    console.log("Not an Alphabet")
}

//Time Complexicity: O(n)

//Faster Approach(Using ASCII Values)


char = "B"

let ascii:number = char.charCodeAt(0);

if(ascii>=65 && ascii<=90){
    console.log("Uppercase character: ", char)
}else if(ascii>=97 && ascii<=122){
    console.log("Lowercase Character: ",char)
}else{
    console.log("Not an Alphabet")
}