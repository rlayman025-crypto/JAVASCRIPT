function  printSomething(name, ...hobbies) {
    console.log(`Hello ${name}`)
    console.log(`so you like.. `)
    for (let hobby of hobbies) {
        console.log(hobby)
    }
}

printSomething("ayman", "coding", "making money", "skating", "gaming")

// in this example : 
// the parameter hobbies, is called the rest parameter , it would hold all further arguments in it as an array 
// so the first argument "ayman" was tied to name, and the rest of arguments were all stored inside hobbies as an array


// similarly the ...operator can be used to spread out the items of an array 
// IN THIS EXAMPLE:
let numbers = [5, 1, 7];
console.log(max(...numbers));
// → 7
// the items of the array numbers are spread out as individual arguments to the function max()



//AND IN HERE:
let words = ["never", "fully"];
console.log(["will", ...words, "understand"]);
// → ["will", "never", "fully", "understand"]

// the array words is spreaded into another list 


// the ... operator works also with objects :)