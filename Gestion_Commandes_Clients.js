let clients = [
 {
 id: 1,
 nom: "Bennani",
 prenom: "Sara",
 ville: "Settat",
 commandes: [
 {
 id: 101,
 date: "2026-04-10",
 produits: [
 { id: 1, libelle: "Clavier", prix: 120, quantite: 2 },
 { id: 2, libelle: "Souris", prix: 80, quantite: 1 }
 ],
 payee: true
 },
 {
 id: 102,
 date: "2026-04-15",
 produits: [
 { id: 3, libelle: "Ecran", prix: 950, quantite: 1 }
 ],
 payee: false
 }
 ]
 },



 {id: 2,
 nom: "Radi",
 prenom: "Hamza",
 ville: "Casablanca",
 commandes: [
 {
 id: 103,
 date: "2026-04-11",
 produits: [
 { id: 4, libelle: "Casque", prix: 200, quantite: 1 },
 { id: 5, libelle: "Webcam", prix: 300, quantite: 1 }
 ],
 payee: true
 }
 ]},


 {id: 3,
 nom: "Khalidi",
 prenom: "Khadija",
 ville: "Rabat", commandes: [
 {
 id: 104,
 date: "2026-04-09",
 produits: [
 { id: 6, libelle: "Imprimante", prix: 1200, quantite: 1 }
 ],
 payee: false
 }
 ]}


];



function Afficher_Client() {
	let i =1;
	clients.forEach((client) => {console.log(`client${i++}: ${client.nom} ${client.prenom}, ${client.ville}\n
	`)})
}
Afficher_Client()



function afficherCommandesClients(idClient) {
	for (let client of clients) {
		if(client.id == idClient) {
			for (let commande of client.commandes) {
				console.log(commande)
			}
		}
	}
}
afficherCommandesClients(1)


function afficherProduitsCommandes(idCommande) {
	for (let client of clients) {
		for (let commande of client.commandes) {
			if (idCommande == commande.id) {
				console.log(commande.produits)
			}
		}
	}
}

afficherProduitsCommandes(101)


function ChercherClient(idClient) {
	for(let client of clients) {
		if (idClient == client.id) {
			console.log(client)
		}
	}
}
ChercherClient(1)




function total(idCommande) {
	let total = 0;
	for (let client of clients) {
		for (let commande of client.commandes) {
			if (idCommande == commande.id) {
				for (let produit of commande.produits) {
					total += produit.prix * produit.quantite
				}
			}
		}
	}
	return total
}
console.log(total(101))






function afficherCommandesNonPayees() {
	let nonpayee = [];
	for (let client of clients) {
		for (let commande of client.commandes) {
			if (!commande.payee) {
				nonpayee.push(commande)
			}
		}
	}
	return nonpayee
}

console.log(afficherCommandesNonPayees())





function ajouterCommande(idClient ,nouvelleCommande) {
	for(let client of clients) {
		if(idClient == client.id) {
			client.commandes.push(nouvelleCommande)
		}
	}
}




function modifierQuantite(idCommande, idProduit, nouvelleQuantite) {
	for(let client of clients) {
		for(let commande of client.commandes) {
			for (let produit of commande.produits) {
				if (idProduit == produit.id) {
					produit.quantite = nouvelleQuantite
				}
			}
		}
	}
}



function supprimerCommande(idCommande) {
	for(let client of clients) {
		for(let commande of client.commandes) {
			if(idCommande == commande.id) {
				let id = client.commandes.indexOf(commande)
				client.commandes.splice(id,1)
			}
		}
	}
} 




function clientPlusGrandMontant() {
	let biggest = -Infinity
	for (let client of clients) {
		let result = 0;
		for (let commande of client.commandes) {
			result+= total(commande.id)
		}
		if (result > biggest) {
			biggest = result
		}
	}
	return biggest
}
console.log(clientPlusGrandMontant())
console.log(total(101) + total(102))






function check(code) {
	let reg = /[A-Z]{3}-\d{4}-\d{3}/
	return reg.test(code)
}

console.log(check("CMD-2026-001"))