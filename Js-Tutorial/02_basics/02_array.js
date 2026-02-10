//Array=> enables storing a collection of multiple items under a single variable.
// javascript arraya are resizable
// Arraya are associated by index values and starts with zero as index number
// Arrays will have reference value meaning change in copied will be change in original as well


const myarray = [0,1,2,3,4,5]
const myheros = ["PR","Vampires"]
const myarray2 = new Array(1,2,3,4,5)
//console.log(myarray2);


// Array Methods
// myarray2.push(6)// adds the value at the last 
// myarray2.pop()// removes the last value 
// myarray2.unshift(9) // adds the values at the beginning
// myarray2.shift() // removes the first value
// console.log(myarray2.includes(9));
// console.log(myarray2.indexOf(3));/
// const newArr = myarray.join()
// console.log(typeof newArr);
// console.log(myarray);

// Slics and Splice////

const myn1= myarray.slice(1,3)
console.log("A", myarray);
console.log(myn1);

const myn2= myarray.splice(1,3) // splice manupulates the array and removes the range os 1,3 
                                // and print the remianing one
console.log(("B", myarray));
console.log(myn2);



