let nom
let prenom
let age
const PI= 3.14
let nombre1
let nombre2
let sum


nombre1 = 2
nombre2 = 3
sum = nombre1 + nombre2
console.log("la somme est: " + sum)
nom = "Ayman"
prenom = "Rilo"
age = 70
console.log("Je suis " + nom + " " + prenom + " et j'ai " + age)
function saluer() {
    return "Bonjour mon amie " + nom +" " + prenom 
}
console.log(saluer())
function somme(nb1 ,nb2) {
    somme = nb1 + nb2
    return "la somme est: " + somme
}
console.log(somme(5,10))

function inscrire() {
    let nom = "AAAA"
    let prenom = "SAMIH"
    let age = 19
    
    if (age == 19) {
        var statut = "etudiant"
    }
    console.log(nom + " " + prenom +" est un " + statut)
}

inscrire()

// Types structurels 
let etudiant = {
    id: 1,
    nom: "ait said",
    prenom: "kaoutar"
};

//Modification
etudiant.nom = "Talbi";
// Ajout de nouvelle cle valeur
etudiant.filiere = "DD";
//Affichage
console.log(etudiant.nom)

let whatever = {
    matters: 'nope',
    exists: 'not reall',
    important: 'not at all',
}
delete whatever.matters

console.log(whatever)
let fruits = ["orange" , "watermellon" , "Apple"]
fruits.push("kiwi")
console.log(fruits)
let a = [1,2,3]
let b = a
a[0] = 5
console.log(a)
console.log(b)


// Les objets
let etudiant2 = {
    id:1 ,
    nom: "ait ali",
    prenom: "el wa3er"
}

// let st= {...etudiant2 , age:18}
// this one above is also a valid option
let st = Object.assign(etudiant2 , {age:18})
console.log(st)

let stagiaires = [
    {nom:"whoever1" ,prenom: "whatever1", age:18, note: 18, coef: 3},
    {nom:"whoever2" ,prenom: "whatever2", age:20, note: 17, coef: 4},
    {nom:"whoever3" ,prenom: "whatever3", age:21, note: 19, coef:5}
]
console.log(stagiaires[1].nom)

// Arrow functions

let jam3 = (x,y) => {
    return x + y
}
// this form below is very valid , for one liner's only , other wise you'll use these {}
// let jam3 = (x,y) => x+y
let nomStagiaires = stagiaires.map((item) => {
    return {nom: item.nom +' '+ item.prenom , age: item.age, group: "DD102",note: item.note , coef: item.coef}
})
console.log(nomStagiaires)
console.log('THIS IS REALLY COOOOOOL')

