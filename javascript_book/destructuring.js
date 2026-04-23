function phi([n00, n01, n10, n11]) {
    return (n11 * n00 - n10 * n01) /
        Math.sqrt((n10 + n11) * (n00 + n01) *
        (n01 + n11) * (n00 + n10));
}

// this is called destructuring , if you're sure a parameter will receive an array 
// u can assign its values to binding names and use them ,



// you can also do this for objects
let {name} = {name: "Faraji", age: 23};
console.log(name);
// → Faraji




// there is another variation of the ... notation for spreading , which is: ?. , and it is used for objects
// when you're not sure weather an object has a certain property we use ?.
let a = {name:"ayman"}
console.log(a?.name)
// --> ayman
console.log(a?.surname)
// --> undefined