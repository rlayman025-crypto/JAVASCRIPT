//EXO 1

let array = [2,3,4,5];
console.log(array.reduce((a,b) => {
	return a + (b*b)
},0))

//EXO 2

let unflattened = [[1,2], [3,4], [5]];
console.log(unflattened.reduce((a,b) => {return a.concat(b)}))

//EXO 3

let array1 = ["apple", "banana", "apple"];
console.log(array1.reduce((acc, word) => {
	if (word in acc) {
		acc[word] += 1
	}
	else {
		acc[word] = 1
	}
	return acc
} , {}))

//EXO 4
let players = [
  {name: "Alice", score: 10},
  {name: "Bob", score: 25},
  {name: "Charlie", score: 15}
];

console.log(players.reduce((a,b) => {
	return a.score < b.score ? b:a
}))



// EXO 5
let array2 = ["apple", "apricot", "banana" , "blueberry" , "cherry"]
console.log(array2.reduce((acc, word) => {
	if (word[0] in acc ) {
		acc[word[0]].push(word)
	}
	else {
		acc[word[0]] = [word]
	}
	return acc
},{}))


// CHALLENGING EXO 1:

let array3 = [[1, 2], [3, 4, 5], [6]]

console.log(array3.reduce((a,b) => {
	return a + b.reduce((acc, num) => {
		return acc + num
	});
},0))


// CHALLENGE EXO 2:
let users = [
  {id: 1, name: "Alice"},
  {id: 2, name: "Bob"},
  {id: 3, name: "Charlie"}
];

console.log(users.reduce((a,b)=> {
	if (!(a[b.id] in a)) {
		a[b.id] = b
	}
	
	return a
},{}))


//CHALLENGE EXO 3

let frequent = ["apple","banana","apple","cherry","banana","apple"];

let counts =  frequent.reduce((acc,word)=> {
	if (word in acc) {
		acc[word] += 1
	}
	else {
		acc[word] = 1
	}
	return acc
},{});
console.log(counts)
console.log(Object.keys(counts).reduce((max_word, word) => {return counts[max_word] > counts[word] ? max_word:word}))


//TWISTED CHALLENGE 3
console.log(frequent.reduce((acc,word) => {
		if (word in acc.counts) {
		acc.counts[word] += 1
		}
		else {
			acc.counts[word] = 1
		}
		if (acc.counts[word] > acc.maxCount ) {
				acc.maxCount = acc.counts[word]
				acc.maxWord = word
		}
		return acc
},{counts: {},maxWord: "",maxCount: 0}).maxWord)
