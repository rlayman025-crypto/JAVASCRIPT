let scripts = require("./scripts.js")

function average(array) {
	return array.reduce((a,b) => a+b) / array.length;
}

console.log(Math.round(average(scripts.filter(s => s.living).map(s => s.year))))
console.log(Math.round(average(scripts.filter(s=> !(s.living)).map(s=> s.year))))

// finding where's a character code is from , chr(250) for example , 
// we'll make a function that finds the range of the character code 
// and the corresponding script to it 
function findChr(code) {
	return scripts.find((s)=> s.ranges.some(([from,to]) => (code >= from && code < to)))
}
console.log(findChr(1910))



