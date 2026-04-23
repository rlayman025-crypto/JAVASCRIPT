let name = 'Ayman';
let surname = "Rilo";
console.log(name)
let number = 0;
while (number <= 10) {
	console.log(number);
	number += 2;
}
console.log('\n\n')

let yourname

// do {
// 	yourname = prompt("What is your name?")
// }while (!yourname)
// console.log("hello " + yourname)


let result = 1
for (let counter = 0; counter < 10; counter++) {
	result = result * 2
	console.log(result)
}

for (let num= 0; num <=12 ; num +=3 ) {
	console.log("this is the iteration " + num)
}

switch (prompt("what is the weather like today?")) {
	case "rainy":
		console.log("Remember to bring an umbrella");
		break;
	case "sunny":
		console.log("Dress lightly");
	case "cloudy":
		console.log("Go outside");
		break;
	default:
		console.log("Unknown weather type");
		break;
}

// In this switch case javascript code , the prompt function will bring an input from the user , and the switch block with its cases
// will try to find the exact match , the case with the matched value will be executed and also the following cases will be executed too until
// a break statement is found
// other wise the switch method finds the matching value first , so there is no randomness and everything is structured

let string = "ana ghadi ldar "
console.log(`galek aymen (${string})`)
// this is how we do it exactly like an f"" string in python


console.log("ayman wa3r".toUpperCase)
// each data type has its own propreties ,for example every string has a toUpperCase and toLowerCase proprety , 
// propreties that contain functions as values are called methods , so toUpperCase is a method 
// remember JS is Object based 

//Examples of methods in arrays:
// push() and pop() methods

let sequence = [1,2,3]
sequence.push(4)
sequence.push(5)
console.log(sequence)
console.log(sequence.pop())
console.log(sequence)

// the push() method adds item to the end of the array , and the pop() method removes the last value from an array
// so its the exact  opposite of push()


let Object1 = {ana: "ayman", "3endi": "18 ans" , saken: "f casa"}
// in this object , properties with invalid binding names must be quoted , like "3endi"
// u can get a list of property names of any object by using the Object.keys function:
console.log(Object.keys(Object1))
//


// There’s an Object.assign function that copies all properties from one object into another
let objectA = {a: 1, b: 2};
Object.assign(objectA, {b: 3, c: 4});
console.log(objectA);
// → {a: 1, b: 3, c: 4}


// The corresponding methods for adding and removing things at the start of an array are called unshift and
// shift respectively , unshift --> add item to the start of the array , shift --> remove item from the start of the array
let todoList = [];
function remember(task) {
todoList.push(task);
}
function getTask() {
return todoList.shift();
}
function rememberUrgently(task) {
todoList.unshift(task);
}



// To search for a specific value, arrays provide an indexOf method.
// The method searches through the array from the start to the end and
// returns the index at which the requested value was found—or -1 if it
// wasn’t found. To search from the end instead of the start, there’s a
// similar method called lastIndexOf:
console.log([1, 2, 3, 2, 1].indexOf(2));
// → 1
console.log([1, 2, 3, 2, 1].lastIndexOf(2));
// → 3
// Both indexOf and lastIndexOf take an optional second argument that
// indicates where to start searching.




// Another fundamental array method is slice, which takes start and
// end indices and returns an array that has only the elements between
// them. The start index is inclusive and the end index is exclusive.
console.log([0, 1, 2, 3, 4].slice(2, 4));
// → [2, 3]
console.log([0, 1, 2, 3, 4].slice(2));
// → [2, 3, 4]
// When the end index is not given, slice will take all of the elements
// after the start index. You can also omit the start index to copy the
// entire array




// u can concatenate arrays together using the concat method, it appends arrays together similar to what + does for strings
// the following example shows both concat and slice in action:
function remove(array, index) {
return array.slice(0, index)
.concat(array.slice(index + 1));
}
console.log(remove(["a", "b", "c", "d", "e"], 2));
// → ["a", "b", "d", "e"]




// in strings a method exists It is called padStart and takes the desired length and padding character as arguments:
console.log(String(6).padStart(3, "0"));
// → 006

// You can split a string on every occurrence of another string with split and join it again with join:
let sentence = "Secretary birds specialize in stomping";
let words = sentence.split(" ");
console.log(words);
// → ["Secretary","birds", "specialize", "in", "stomping"]
console.log(words.join(". "));
// → Secretary. birds. specialize. in. stomping


// A string can be repeated with the repeat method, which creates a new
// string containing multiple copies of the original string, glued together:
console.log("LA".repeat(3));
// → LALALA





// it is useful to have a function accept any number of argument , we do it by putting 3 dots(...) before the function's
// last parameter
function max(...numbers) {
	let result = -Infinity;
	for (let number of numbers) {
		if (number > result) result = number;
	}
	return result;
}
console.log(max(4, 1, 9, -2));
// → 9
