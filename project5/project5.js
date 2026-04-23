let nom = document.getElementById("nom").value
let prenom = document.getElementById("prenom").value
let age = document.getElementById("age").value

let clients = []
let ajouter = document.getElementById("ajouter")
ajouter.addEventListener("click",()=> {
    let nom = document.getElementById("nom").value
    let prenom = document.getElementById("prenom").value
    let age = document.getElementById("age").value

    let client = {"nom":nom, "prenom":prenom , "age": age}
    clients.push(client)
    client = {}

})

let afficher = document.getElementById("afficher")
afficher.addEventListener("click", ()=> {
    parent = document.createElement("ul")
    document.body.append(parent)
    for (item of clients) {
        let list_item1 = document.createElement("li")
        list_item1.innerText = `${item.nom} ${item.prenom} a ${item.age} ans`
        parent.append(list_item1) 
    }
    clients = []
})

