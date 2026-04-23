let stagiaire = [{
	  id:1
	, nom: "khalid"
	, prenom: "Karim"
	, age:18 
	, modules1:[{id:1,libelle: "algorithm",notes:[18,19,20],efm:18},
		   {id:2,libelle: "DB",notes:[19,19,20],efm:17},
			{id:3,libelle:"Francais",notes:[13,14,15],efm:20}]
		},
	{
	  id:2
	, nom: "Othman"
	, prenom: "bno Affan"
	, age:20 
	, modules1:[{id:1,libelle: "algorithm",notes:[16,18,10],efm:18},
		   {id:2,libelle: "DB",notes:[19,15,12],efm:17},
			{id:3,libelle:"Francais",notes:[10,14,15],efm:20}]
		}]





let i = 0
stagiaire.NoteGeneral = 0;
for (let module1 of stagiaire.modules1) {
	if (i == stagiaire.modules1.length) {
		break
	}
	stagiaire.modules1[i].NoteTotal = Math.round((module1.notes.reduce((x,acc)=> {return acc += x}) + module1.efm *3) / 6)
	stagiaire.NoteGeneral += stagiaire.modules1[i].NoteTotal /stagiaire.modules1.length
	i++
}

console.log(stagiaire)
