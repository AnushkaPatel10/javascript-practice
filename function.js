// function-a block of code that can be reused and perform a particular tasks
function sayhello(){
    console.log('Anushka')
}
sayhello()// call many time function-calling of function


// add two number
// argument -function variable pr likhte hai like (a,b )
//parameter (5,10)
function add(a,b){
    console.log(a+b);
}
add (5,10)
add (5,10)
add (5,10)
// multiply twono.
function multiply(a,b){
    //console.log(a*b);
    return a*b;
}
 let a=multiply (5,10)
 console.log('multiply of two no.',a);
multiply (5,30)
multiply(15,10)


// for unlimited no argument accept
function addnumber(a,b){
    console.log(arguments)
}
addnumber(10,21,31,42,55) // yeh length bata deta hai aur hum apne acc. argument lelete hai


// add number acc to our requirement using argument 
function addnumbers(...args) {
    let ans = 0;
    for (let i = 0; i < args.length; i++) {
        ans += args[i];
    }
    return ans;
}
// or qithout argument used 
function addnumbers1(...numbers) {//spread operator
    let ans = 0;
    for (let i = 0; i < numbers.length; i++) {
        ans += numbers[i];
    }
    return ans;
}

let result = addnumbers1(10, 23, 45, 67, 89);
console.log(result);

// arrow funtion-
// 1.Syntax
const sayhello1 =()=>{
    console.log("hello")
};
sayhello1 ();
// add two no
const add1 =(a,b)=>{
    return a+b;
};
console.log(add(2,3));
// one liner approach 
const add2 =(a,b)=>a+b;
console.log(add2(2,3));


//2.argument keyword - arrow  function mai nhi use hota hai we used spread operator


// 3.Hoisting -phle function define krna hai uske baad call krna hai
const sayhey=()=>{
    console.log("Anushka");
};
sayhey();
//4.this keyword-
// normal function-it refer function obj
const obj={
    value:20,
    myfunction:function(){
        console.log("value is"+ this.value )
    },
};
obj.myfunction();
// arrow - refer window obj
const obj1={
    value:20,
    myfunction:()=>{
        console.log( this )
    },
};
obj1.myfunction();



//High order and Callback(cb) function-that take a function as argument
//high order
function add4(a,b,cb){
    let result = a + b ;// full add function is high order
    cb(result);//callback function
}

add4(2,4,function(val){
    console.log(val);
});
//high order with arrow 

function add4(a,b,cb){
    let result = a + b ;
    cb(result);
}
add4(2,4,val=> console.log(val));