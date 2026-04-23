class Animal{
	constructor(name) {
		this.name = name
	}
	speak() {
		console.log(`My name is ${this.name}`)
	}
	eat(food) {
		console.log(`${this.name} eats ${food}`)
	}
}

class Dog extends Animal {
	constructor(name,breed) {
		super(name)
		this.breed = breed
	}
	speak() {
		console.log(`${this.name} barks!`)
	}

}
const cat = new Animal("Milo")
cat.speak()
cat.eat("fish")
const dog = new Dog("Rex","German Shepherd")
dog.speak()

