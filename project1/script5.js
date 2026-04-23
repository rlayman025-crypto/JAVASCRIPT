let title = document.getElementById("title");
let titre = document.getElementsByClassName("titre");
let anchor = document.getElementsByTagName("a");
let container = document.querySelector("div");

console.log(anchor)
console.log(titre)
console.log("Hello World")
console.log(title)
console.log(container)

let parent = document.getElementById("parent");
for (let i = 0; i < parent.children.length; i++) {
    console.log(parent.children[i].nodeName + " - " + parent.children[i].textContent);
}   





