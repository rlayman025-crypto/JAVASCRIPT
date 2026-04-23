let proto = {
	speak(line) {
		console.log(`the ${this.type} rabbit says ${line}`)
	}
}

let blackrabbit = Object.create(proto)
blackrabbit.type = "black"

console.log(blackrabbit.speak("i'm fear and darkness"))

let proto1 = {
	construct(name,surname) {
		this.name = name 
		this.surname = surname
		return ""
	},
}

let whatever = Object.create(proto1)

// this is a fucking comment
whatever.construct("ayman","rilo")
console.log(whatever.name , whatever.surname)


