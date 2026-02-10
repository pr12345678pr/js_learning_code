let mydate = new Date()
// console.log(mydate);
// console.log(mydate.toString());
// console.log(mydate.toDateString());
// console.log(mydate.toLocaleString());
// console.log(typeof mydate); // date returns object as type of
// In java script month starts with 0  while proving Date (2023,0,14) in this format
//and ("2023-01-14") in this format it is 01 only 

let mytimestamp = Date.now()// this gives u the current date 

console.log(mytimestamp);
console.log(mydate.getTime());
console.log(Math.floor(Date.now()/1000));// to get date in seconds









