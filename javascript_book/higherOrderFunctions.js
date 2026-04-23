let labels = []

let repeat = (n,action) => {
	for (let i = 0; i<n; i++) {
		action(i)
	}
}

repeat(5,(b)=>{ labels.push(`Unit${b+1}`)});

console.log(labels)

// THESE TYPE OF FUNCTIONS ARE CALLED "HIGHER ORDER FUNCTIONS"
// which  means u can pass in function values as arguments , and these higher order functions accept them
// and also can return them

// in the repeat function we passed in the second parameter as a nameless function value with a parameter (b)
// this nameless function was stored in the parameter action , so now it has a name , 'action()'
// and within the repeat function the action() function took the i as an argument and the execution was done 
// so this solves the ambuguity about these type of functions , they're idea is eaaaasy