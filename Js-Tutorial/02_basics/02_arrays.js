const marvel_hero =["thor","Ironman"]
const dc_hero=["Spiderman","Aquawomen"]
//marvel_hero.push(dc_hero)
// console.log(marvel_hero);
// console.log(marvel_hero[2][1]);
 //const allHero = marvel_hero.concat(dc_hero)
 //console.log(allHero);

 const newheros = [...marvel_hero,...dc_hero] // spread operator which is used to concat as well
 //console.log(newheros);
const newarray = [1,2,3,[4,5,6],7,[6,7,[4,5]]] // to get all the sub arrays into single array we use flat
const realarray = newarray.flat(Infinity)// infinty defines the depth pof subarrays to be checks we can give particular number as well
// console.log(realarray);
 console.log(Array.isArray("PR"));// checks if the value is array
 console.log(Array.from("PR"));// used for converting it into array
 console.log(Array.from({name : "PR"}));// we need to give which needs to be converted key or value else it will give []  blank 
 
 let scor1=100
 let scor2=200
 let score3=300
 console.log(Array.of(scor1,scor2,score3));// of is used to convert multiple variables
 
 
 
 
 

