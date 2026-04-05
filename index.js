//foreach
//map
//filter
//sort
//find
//findIndex
//every
//some
//reduce

let colors = ["Aqua", "Black","Blue","Brown","Red","White","DarkBlue","DarkGray",]
let numbers = [1 ,2 ,3 ,4 ,5 ,6 ,7 ,8 ,9]

// for (let i=0;i<colors.length;i++)
// {
//     const color = colors[i];
//     console.log(color)
// }

let allColors = " ";
for (let i=0;i<colors.length;i++)
{
    const color = colors[i];
   allColors+=color+" ";
}
console.log(allColors)


let allNumbers = "";
for (let i=0;i<numbers.length;i++)
{
    const number = numbers[i];
   allNumbers += number + " ";
}
console.log(allNumbers);

console.log("Hi")