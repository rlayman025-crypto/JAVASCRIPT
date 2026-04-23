const stagiaires= []

btnsubmit.addEventListener("click", ajouterStagiaire)
afficher.addEventListener("click",afficherStagiaires)

function ajouterStagiaire(e) {

    e.preventDefault();
    let vnom = document.getElementById("txtnom").value;
    let vprenom = document.getElementById("txtprenom").value;
    let vage = document.getElementById("txtage").value;

    let stagiaire = {nom:vnom, prenom:vprenom, age:vage ,stagiaire:stagiaires.length +1}

    stagiaires.push(stagiaire)
    stagiaire = {}
}

function afficherStagiaires(e) {
    e.preventDefault();
    for (i of stagiaires) {
        console.log(`Stagiaire ${i["stagiaire"]}`)
        console.log(`Nom: ${i["nom"]}`)
        console.log(`Prenom: ${i["prenom"]}`)
        console.log(`Age: ${i["age"]}`)
    }
}
