//Number
let annee;
let nAnnee;
annee = "2026"
nAnnee = Number(annee) // Conversion de string en number
console.log(typeof(nAnnee))

//Boolean
let estConnecte;
estConnecte = 0
console.log(Boolean(estConnecte))
console.log(typeof(estConnecte))

console.log(Boolean(1))

//Date
let vDate = new Date()
console.log(vDate)
console.log(String(vDate.getDate()))
console.log(vDate.getDate().toString())