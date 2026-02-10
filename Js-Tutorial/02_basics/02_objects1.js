//Singleton object
const tinderUser = new Object()
//const tinderUser ={}=> non singelton object
tinderUser.Age = "24"
tinderUser.name ="Paul"
// console.log(tinderUser);
 
const  regularone ={
    email: "pr@gmail.com",
    fullname :{
        name :{
        firstname:"hitesh",
        lastname : "PR"
        }
    }
}
//console.log(regularone.fullname.firstname?.name);


const obj1 ={1:"a",2:"b"}
const obj2 ={3:"a",4:"b"}
//const obj3={obj1,obj2} // this gives as two separate arrays
//const obj3 = Object.assign({},obj1,obj2)// this gives a combined one
const obj3 ={...obj1,...obj2}// spread operater 
//console.log(obj3);

const users =[
    {
        id :1,
        email :"hi@gmail.com"
    },
    {
        id: 2,
        email :"hi@gmail.com"
    },
    {
        id: 2,
        email :"hi@gmail.com"
    },
    {
        id: 2,
        email :"hi@gmail.com"
    }
]// From database we gets data as array and we can have multiple objects with , separated

//console.log(tinderUser);
users[1].email
// console.log(Object.keys(tinderUser));// keys o/p are given in array
// console.log(Object.values(tinderUser));// to get the values
// console.log(Object.entries(tinderUser));// this gives key and value data as o/p
// console.log(tinderUser.hasOwnProperty('Age'));// this function is used the check the value present or not


/**********Destructing of objects. *************/
// destructing happens in both arrays and objects as well

 const course={
    courseName:"js study",
    price:"99",
    courseInstructor:"hitesh"

 }
//console.log(course.courseInstructor);// direct way
//const{courseInstructor}=course
const{courseInstructor:instructor}=course// incase if we want to change the name meaning in console log only
console.log(instructor);// another way to display o/p


/****************API'S************ */
//API's can be in json format or array format 
//{
// "name":"PR",
// "Age":26,
// "price":"free"} or 
// [
//     {

//     },
//     {

//     }
// ]














