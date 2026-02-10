// Types of Memory Stack and heap
// Stack memory has Primitive type data and heap has non-primitive data type
// From stack we get copied value and from heap we get refrence value that is 
//the original value
let myobj ="PR1234"
let myobj_1= myobj
myobj_1 = "hiheloow"
// console.log(myobj_1);
// console.log(myobj);

let userOne = {
    userEmail :"qwertypoiu@gmail.com",
    upi:"hiybl"
}

let user_2 = userOne
user_2.email = "hello@yahoo.com"
console.log(userOne.email);
console.log(user_2.email);

