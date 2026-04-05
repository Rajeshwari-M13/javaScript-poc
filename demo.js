//Function Declarartion
// function add(numA ,numB)
// {
//     return numA + numB
// }
// add(10,5)


//Function Expression
// const addNumbers = function add(numA ,numB)
// {
//     return numA + numB
// }
// addNumbers(5,5)

// Arrow function
// const addNumbers =  (numA, numB) => 
// {
//     return numA + numB
// }


// const addNumbers = (numA, numB) => numA + numB;

// const square = (num) => num * num;

// function square (num)
// {
//     return num*num;
// }

// addNumbers(2,2)

//String methods

//charAt
//toUpperCase
//lowerCase
//trim
//trimEnd 
//trimStart
//concat
//endsWith
//include
//indexOf
//lastIndexOf
//padEnd
//padStart
//repeat
//replace
//slice
//spilt
//substring
//Strings

const username = "rajeshwari"
const tagline = "Everything will be fine"
console.log(username)
console.log(tagline)

//charAt
console.log(username.charAt(2)); 

//toUpperCase
console.log(username.toUpperCase());

//toLowerCase
console.log(tagline.toLowerCase());

//trim,trimEnd,trimStart
let str = "  hello  ";
console.log(str.trim()); 
console.log(str.trimEnd()); 
console.log(str.trimStart()); 

//concat
let result = username.concat(" - ", tagline);
console.log(result);

//endsWith
console.log(tagline.endsWith("fine"))
console.log(tagline.endsWith("E"))

//includes
console.log(username.includes("j"))
console.log(tagline.includes("good"))

//indexOf
console.log(tagline.indexOf("will"))
console.log(tagline.indexOf("ab"))

//lastIndexOf
console.log(tagline.lastIndexOf("be"))

//padEnd
let a = username.padEnd(15, "*");
console.log(a);


//repeat
console.log(username.repeat(3))


//replace
console.log(tagline.replace("fine", "Good"))

//slice
console.log(tagline.slice(0,13))
console.log(username.slice(0,4))

//split
console.log(tagline.split(" "))

//subString

console.log(tagline.substring(5,10))
console.log(tagline.substring(10,0))

console.log("Hello")

