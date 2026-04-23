const SCRIPTS = require("./scripts.js")

names = SCRIPTS.map(s => s.name);

let longest = ""
for (name of names) {
	if (name.length > longest.length){
		longest = name
	}
}
console.log(longest)