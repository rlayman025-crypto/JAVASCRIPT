// let string = ""
// for (let counter = 0; counter < 7; counter++ ) {
//     string+= "#"
//     console.log(string)
// }


// class Personne {
//     constructor(id, nom,prenom) {
//         this.id = id;
//         this.nom =nom;
//         this.prenom = prenom;
//     }
//     presentez_vous() {
//         return `I am ${this.nom} ${this.prenom}`
//     }
// }

// const obj1 = new Personne(1,"ayman", "rilo")
// console.log(obj1.presentez_vous());

// class stagiaire extends Personne {
//     constructor (id,nom,prenom,groupe) {
//         super(id,nom,prenom);
//         this.gropue = groupe
//     }

//     presentez_vous() {
//         return `${super.presentez_vous()} and My groupe is ${this.groupe}`
//     }
// }
// console.log(obj2)


function afficheclients (){
    for (i=0; i < clients.length ; i++){
        console.log (client [i].nom ,client[i].prenom ,client[i].ville);
    };
}