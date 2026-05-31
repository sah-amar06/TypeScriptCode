
function gradeCheck(num:number):string{
    if(num<0 || num>100){
        return "Invalid Marks"
    }
     else if(num>=90){
        return "Grade A";
     }else if(num>=75){
        return "Grade B"
     }else if(num>=60){
        return "Grade C"
     }else if(num>=40){
        return "Grade D"
     }else{
        return "Failed"
     }
}

console.log(gradeCheck(100))
console.log(gradeCheck(101))
console.log(gradeCheck(0))
console.log(gradeCheck(96))
console.log(gradeCheck(77))
console.log(gradeCheck(68))
console.log(gradeCheck(42))
console.log(gradeCheck(39))

//Boundary Values check

console.log(gradeCheck(91))
console.log(gradeCheck(90))
console.log(gradeCheck(89))