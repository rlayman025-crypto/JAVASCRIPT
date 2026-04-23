class Vec {
	constructor(x,y) {
		this.x = x;
		this.y = y;
	}
	plus(other) {
		return new Vec(this.x + other.x , this.y + other.y)
	}
	minus([a,b]) {
		return new Vec(this.x - other.x, this.y - other.y)
	}
	get length() {
		let length = Math.sqrt(this.x**2 + this.y**2);
		return length
	}
}


vector1 = new Vec(2,3)
vector2 = new Vec(4,5)
console.log(vector1.length)
vector3 = vector1.plus(vector2)
console.log(vector3.length)


