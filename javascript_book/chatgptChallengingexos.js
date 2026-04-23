// CHALLENGE EXO 1
const people = [
 {name:"Ali", age:17, score:60},
 {name:"Sara", age:22, score:90},
 {name:"Lina", age:25, score:85},
 {name:"Omar", age:19, score:40},
 {name:"Yassine", age:30, score:95}
]
// use filter + map
console.log(people.filter((item) => item.age > 18 && item.score > 80).map((item) => item.name.toUpperCase()))



// CHALLENGE EXO 2
const numbers = [1,3,4,2,3,5,6,1,4,4]
// return only duplicated numbers , numbers that appeared more than once
let old  = []
console.log(numbers.reduce((acc,item) =>{
    if  (!(old.includes(item))) {
        old.push(item)
    }
    else if (!acc.includes(item)){
        acc.push(item) //
    }
    return acc
},[]))


//CHALLENGE EXO 3
const sentence = "javascript is powerful and javascript is fun";
let list = sentence.split(" ")

console.log(list.reduce((acc,word) => {
    acc[word] = (acc[word] || 0) + 1
    return acc
},{}))



//CHALLENGE EXO 4
const products = [
 {name:"Laptop", price:1200},
 {name:"Phone", price:800},
 {name:"Tablet", price:600},
 {name:"Monitor", price:300}
];
let biggest = products[0] ;
console.log(products.reduce((acc,product) => {
    if (product.price > acc.price ) {
        biggest = product
    }

    return biggest
}))


// THE BRUTAL ONE 
const users = [
 {name:"Ali", age:17},
 {name:"Sara", age:25},
 {name:"Lina", age:30},
 {name:"Omar", age:15}
];
// return adults and minors

console.log(users.reduce((acc,user)=> {
    if (user.age >= 18 ) {
        acc.adults.push(user.name)
    }
    else {
        acc.minors.push(user.name)
    }
    return acc
},{adults : [] , minors: []}))



// ULTIMATE CHALLENGE:
const transactions = [
 {user:"Ali", amount:200},
 {user:"Sara", amount:300},
 {user:"Ali", amount:100},
 {user:"Sara", amount:50},
 {user:"Lina", amount:400}
];

console.log(transactions.reduce((acc,transaction) => {
    if (!(transaction.user in acc)) {
        acc[transaction.user] = transaction.amount
    }
    else {
        acc[transaction.user] += transaction.amount
    }
    return acc
} , {}))