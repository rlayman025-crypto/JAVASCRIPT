let ParentObj = {
    name : "ayman",
    surname: "rilo",
    age: 18
};

let childObj = Object.create(ParentObj);

childObj.name = "youssef";
childObj.surname = "rilo";
childObj.age = 16;

console.log(ParentObj)
console.log(childObj)
