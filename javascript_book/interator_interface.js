// the manual way of creating an iterator interface

let myIterable = {
	Data: [1,2,3,4],
	normal_iterator: function () {
		index = 0;

		// iterator logic
		return {
			next: () => {
				if (index < this.Data.length) {
					return {value: this.Data[index++],done: false};
				}
				else {
					return {value: this.Data[index++], done: true}
				}
			}
		}
	}
}

let iterator = myIterable.normal_iterator()

console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())






// The generator implicit UNIVERSAL method of creating an interator interface

class Range {
	constructor (start , end) {
		this.start = start;
		this.end = end;
	}

	// Implementing the iterator interface
	*[Symbol.iterator]() { // we use the naming [Symbol.iterator] because js reads it as an iterable object , so it's an important convention, now [Symbol.iterator] can work with for/of loops automatically
	// we use the "*" notation to indicate that this is a generator function , (a function that can pause at a certain point and be called again to complete execution from last stopping point)
		for (let i = this.start; i <= this.end; i++) {
			yield i; // we use yield instead of return to explicitly say return this than stop , like a checkpoint of where to stop
		}
	}
}

const myRange = new Range(1,5);
for (const num of myRange) {
	console.log(num)
}