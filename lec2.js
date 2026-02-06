//06-02-26

function add(p,q){
    return (p+q);
}
console.log(add(10,20))

//arrow function- helps to reduce the time taken for a code to run, similar to shorthand
const multiply= (p,q)=>p*q; //Q: Why is const used here?; A: When using arrow function, we use const
console.log("Arrow function",multiply(5,5));

//array
let arr=[10,20,30,40];//Declaration + Initialization
console.log(arr[0]);
arr.push(20);
arr.pop();
console.log(arr);

//object
let student={
    name:"SC",
    age:20,
    course:"B.Tech"
};
let today= new Date();
//Java is not completely object oriented because it allows the use of primitive datatypes unlike a language called Smalltalk which is complete OO

//math function
console.log(Math.sqrt(4))//after Math. a list of usable functions appers, select the one required
console.log(Math.pow(4,2))
console.log(Math.random())

//string
text="Hello World"
console.log(text.length);
console.log(text.toUpperCase());
console.log(text.toLowerCase());
console.log(text.includes("java"));//to check for a substring

//type conversion
let strnum= "123";
let convert= Number(strnum);
console.log(convert);

//NaN- Not a Number
console.log(isNaN("abc"));
console.log(isNaN(123));

//dom manipulation- IMPORTANT
setTimeout(()=>{
    console.log("Executed after 2 seconds");
},2000)//2000 is in milliseconds(ms);2s=2000ms, similarly, 1s=1000ms,...    
//setTimeout controls the delay in execution of a task

//for,switch,if

//try catch
try{
    let result= x/0;
    console.log(result);
}catch(error){
    console.log("Error");//Zero Divisibility Error
}
//try, catch, throw, and finally handle errors(exceptions)
//finally block always executes even if the function executes without error