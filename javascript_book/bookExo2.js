class Group {
	constructor() {
		this.list = []
	}
	add(value) {
		if (!this.list.includes(value)) {
			this.list.push(value)
		}
	}
	delete(value) {
		if (this.list.includes(value)) {
			this.list = this.list.filter((x)=> x !== value )
		}
	}
	has(value) {
			return this.list.includes(value)
	}
	static from(array) {
	  let group = new Group();
	  for (let item of array) {
	    group.add(item);
	  }
	  return group;
	}
	[Symbol.iterator]() {
		let index = 0;
		let members = this.list;
		return {
			nex() {
				if (index < members.length) {
				return {value: members[index++],done:false}
				}
				else {
					return {done:true}
				}
			}
			
		}
		
	}
}



let group =Group.from([1,2,3,4])
for (let item of group) {
	console.log(item)
}
