const body = document.body
const ajouter_btn = document.querySelector("#ajouter")
const save_btn = document.querySelector("#save")
let modifier_btn = document.querySelector("#modifier")
let supprimer_btn = document.querySelector("#supprimer")
let meilleur_btn = document.querySelector("#meilleur")

let students = []

ajouter_btn.addEventListener("click", (e)=> {
    e.preventDefault()
    const  id = document.querySelector("#id").value 
    const  nom = document.querySelector("#nom").value 
    const  group = document.querySelector("#group").value 
    const  filiere = document.querySelector("#filiere").value 
    const  module = document.querySelector("#module").value 
    const  note = Number(document.querySelector("#note").value )

    let student = {nom: nom, id: id, group: group, filiere: filiere, module: module, note: note}
    students.push(student)
})

meilleur_btn.addEventListener("click" ,(e)=> {
    e.preventDefault()

    if (students.length === 0){
    alert("No students added")
    return
    }
    const table = document.querySelector("#tbody")
    table.innerHTML = ""
    let best = students[0];
    for (let i =1 ; i < students.length; i++){
        if (students[i].note > best.note) {
            best  = students[i]
        }
    }

   const decision = best.note >= 10 ? "Admis" : "Redoublant"
   const row = `
    <tr class="text-center">
        <td>${best.id}</td>
        <td>${best.nom}</td>
        <td class="font-bold text-green-600">${best.note}</td>
        <td>${best.filiere}</td>
        <td>${best.group}</td>
        <td>${best.module}</td>
        <td>${decision}</td>
        <td>
            <button style = "background-color:red ; color: white; border:none ;padding : 5px; border-radius: 5px" id  = "supprimer">Supprimer</button>
            <button style = "background-color: green; color: white; border:none; padding : 5px; border-radius: 5px" id = "modifier">Modifier</button>
        </td>
    </tr>
    `
    table.innerHTML += row
})

save_btn.addEventListener("click" ,(e)=> {
    e.preventDefault()

    if (students.length === 0){
    alert("No students added")
    return
    }
    const table = document.querySelector("#tbody")
    table.innerHTML = ""
    for (let i =0 ; i < students.length; i++){
        let decision = students[i].note >= 10 ? "Admis" : "Redoublant"
        let row = `
                <tr class="text-center">
                    <td>${students[i].id}</td>
                    <td>${students[i].nom}</td>
                    <td class ="font-bold text-green-600">${students[i].note}</td>
                    <td>${students[i].filiere}</td>
                    <td>${students[i].group}</td>
                    <td>${students[i].module}</td>
                    <td>${decision}</td>
                    <td>
                        <button style = "background-color:red ; color: white; border:none ;padding : 5px; border-radius: 5px" id  = "supprimer">Supprimer</button>
                        <button style = "background-color: green; color: white; border:none; padding : 5px; border-radius: 5px" id = "modifier">Modifier</button>
                    </td>
                </tr>
                `
        table.innerHTML += row
    }
})
