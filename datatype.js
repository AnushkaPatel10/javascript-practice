// Data Type
// Numbers
let num = 3.14;
let num2 = 10;
console.log(num + num2);
console.log(num + num2 + 10 );

//string
let firstName ='Anushka';
const lastName ="Patel";
console.log(firstName + lastName);//concatenation and *
// stirng ko number ke form mai likhna ho
//string + string=string
//string + number = string
// string *1=number
console.log('123'* 1)//multiply by 1 

//Boolean
let isloggedIn= false
let isloggedIn1= true 
// check of js consider ture=1and false =0
if (1){
    console.log(true)
}//same 1 ki place pr 0 krege toh no response 
//other way to prove 
console.log(isloggedIn+ 10)
console.log(isloggedIn1+11)// used -,*,/

//NULL
let LastLoginDate = null;
//or use undefined 

//object
const person = {
    firatName:'Anushka',
    lastName:'patel',
    age:22,
    isloggedIn:false,
}
console.log(person)
console.log(person.age)//only access single property
console.log(isloggedIn)
console.log(LastLoginDate)
 // type of operator
 console.log(typeof 123 )
 console.log('123')
 console.log( typeof(LastLoginDate))