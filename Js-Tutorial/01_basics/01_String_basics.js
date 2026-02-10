const name ="PR"
const repo = 50
console.log(name + repo+" value ");

console.log(`Hello may name is ${name}`);

//Declaring a string
const gameName = new String('PRhv_hv_hc')
console.log(gameName);
console.log(gameName.__proto__);// to check the prototype os the string 
// length =>to know the length of string
//charAt => to check what character is available at the privided index 
// and indexOf to know the specific character index number
// substring and slice are used to get the range of string characters
// in slice we can give negative values as the start value as well but not in 
// substring
const newname = gameName.substring(0,2)
console.log(newname);
const new_11 = gameName.slice(-2,1)
console.log(new_11);
//trim is used to remove starting and end spaces in the string

const url = "pr12345@google.com"
console.log(url.replace('12','89'));// replace is used to replace a specific value 
console.log(url.includes('pr')); // inclues is used to check whether the string is present or not
console.log(gameName.split('_'));







