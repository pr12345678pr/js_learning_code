// objects are defined in two types 1. literal and 2. constructure
//singletone=> whenever we create object only from constructer singletone is built

/****** object liter"al********* */
const mysym= Symbol("key1")
const Juser={
    name : "Prathyusha",
    Age: 25,
    [mysym]:"mykey1",
    Profession : "Software",
    email :"prathyusha.badisetti@gmail.com",
    islogged :false
}// syntax for declaring object
// console.log(Juser["name"]);
// console.log(Juser[mysym]);
Juser.email="prathyusha.badisetti@google.com"
//Object.freeze(Juser)// freeze is used to free the array any changes post this wont be reflected
//console.log(Juser);

// functions
Juser.gretting = function(){
    console.log("Hello JS User");    
}
Juser.grettingTwo=function(){
    console.log(`Hello JS User,${this.Age}`);
    
}

console.log(Juser.gretting());
console.log(Juser.grettingTwo());





