/*const age =19;
if (age >=18){
    console.log("you can vote")
} else {
    console.log("you can't vote")
}*/


// else if just an example
/*const age =89;
if (age >=18){
    console.log("you can vote")
} else if (age >=80) {
    console.log("yes you are adult")
} else {
    console.log("you can't vote")
}*/


//ternary operator Drawback-cant use ifelse
//phele true condition define then (:) else false condition start
const age = 90;
age >= 18 ? console.log('yes'):console.log('no')


//switchcase
const option = 5 ;
switch (option){
    case 1:{
        console.log('Namaste')
        break;
    }
    case 2:{
        console.log('Hello')
        break;
    }
    case 2:{
        console.log('Holla')
        break;
    }
    default: console.log('invalid option')
}
//another example
let a = 20;
let opt = '*'
let b = 20;
switch(opt){
case '-': console.log(a*b);
    break;

    case '+': console.log(a*b);
    break;

    case '*': console.log(a*b);
    break;
}




