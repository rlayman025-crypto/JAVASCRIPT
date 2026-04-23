const article = "whatever, Aym2an Aym3an Aym1an";
let nameSearch = /Aym[1,2,3]an/g;//first syntax form
let nameS = new RegExp(`whatever?`);//second syntax form

const searchIndex = [...article.matchAll(nameSearch)]
console.log(searchIndex)

listModules = "POO-HTML-JAVASCRIPT-CSS-PHP"
let cle = /[\s-]/;

let lista = listModules.split(cle);
console.log(lista)


