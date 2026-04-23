const form = document.querySelector("form");
const id = document.querySelector("#id");
const nom = document.querySelector("#nom");
const prenom = document.querySelector("#prenom");
const age = document.querySelector("#age");
const mod = document.querySelector("#module");
const cc1 = document.querySelector("#cc1");
const cc2 = document.querySelector("#cc2");
const cc3 = document.querySelector("#cc3");
const efm = document.querySelector("#efm");
const btnAjouter = document.querySelector("#ajouter");
const btnModifier = document.querySelector("#modifier");
const table = document.querySelector("tbody");
const btnSupprimer = document.querySelector("#supprimer")
let stagiaires = []



function Afficher() {
    table.innerHTML = ""
    for (let stagiaire of stagiaires) {
        let row = document.createElement("tr")
        row.setAttribute("id", stagiaire.id)
        let column = `
                <td>${stagiaire.id}</td>
                <td>${stagiaire.nom}</td>
                <td>${stagiaire.prenom}</td>
                <td>${stagiaire.age}</td>
        `
        row.innerHTML += column
        let td  = document.createElement("td")
        for (let mod of stagiaire.modules) {
            let mod1 = `
                <div class="module-box">
                  <strong>${mod.libelle}</strong>

                  CC1: ${mod.notes[0]} | CC2: ${mod.notes[1]} | CC3: ${mod.notes[2]} | EFM: ${mod.efm} || NoteModule : ${mod.noteModule}
                </div>
               `
               td.innerHTML += mod1
        }
        let mod2 = `<div class="module_box">
                        <strong>Note Générale : ${stagiaire.noteGlobal}</strong>
                    </div>`
        td.innerHTML += mod2
        row.appendChild(td)
        table.appendChild(row)
    }
};


function check(vid,vnom,vprenom,vage,vmod,vcc1,vcc2,vcc3,vefm) {
        for (let stagiaire of stagiaires) {
        let noteModule = 0
        if (vid == stagiaire.id) {
            if (stagiaire.modules.length == 2) {
                return true
            }
            else {
                let noteModule =  Math.round(([vcc1, vcc2, vcc3].reduce((acc, x) => acc + x) + vefm * 3) / 6)
                let mod = {libelle: vmod, notes: [vcc1,vcc2,vcc3], efm: vefm, noteModule:noteModule}
                stagiaire.modules.push(mod)
                stagiaire.noteGlobal = Math.round(stagiaire.modules.reduce((acc, m) => acc + m.noteModule, 0) / stagiaire.modules.length);
                console.log(stagiaires)
                Afficher()
                return true
      }
     }
    }
    return false
}

btnAjouter.addEventListener('click', function (e){
    e.preventDefault()
    let vid = id.value;
    let vnom = nom.value;
    let vprenom = prenom.value;
    let vage = age.value;
    let vmod = mod.value;
    let vcc1 = Number(cc1.value);
    let vcc2 = Number(cc2.value);
    let vcc3 = Number(cc3.value);
    let vefm = Number(efm.value);
    
    if (check(vid,vnom,vprenom,vage,vmod,vcc1,vcc2,vcc3,vefm)) {
        return
    }
    let noteModule = Math.round(([vcc1, vcc2, vcc3].reduce((acc, x) => acc + x) + vefm * 3) / 6)
    let stagiaire = {id: vid, nom: vnom, prenom: vprenom, age: vage,modules: [{libelle: vmod , notes: [vcc1,vcc2,vcc3], efm: vefm, noteModule : noteModule,}],noteGlobal :   noteModule };
    stagiaires.push(stagiaire)
    console.log(stagiaires)
    Afficher()
    return
});


table.addEventListener("click" , function(e) {
    e.preventDefault()

    for (let child of table.children) {
        child.removeAttribute("class")
    }

    if (e.target.matches("td")) {
        e.target.parentElement.classList.add("colored");
    }
    for (let stagiaire of stagiaires) {
                if (e.target.parentElement.getAttribute("id") == stagiaire.id) {
                    id.value = stagiaire.id;
                    nom.value = stagiaire.nom;
                    prenom.value = stagiaire.prenom;
                    age.value = stagiaire.age;
                    mod.value = stagiaire.modules[0].libelle;
                    cc1.value = stagiaire.modules[0].notes[0];
                    cc2.value = stagiaire.modules[0].notes[1];
                    cc3.value = stagiaire.modules[0].notes[2];
                    efm.value = stagiaire.modules[0].efm;
                }
            }
})


btnModifier.addEventListener("click", function(e) {
    e.preventDefault();
    // let vid = id.value;
    let vnom = nom.value;
    let vprenom = prenom.value;
    let vage = age.value;
    let vmod = mod.value;
    let vcc1 = Number(cc1.value);
    let vcc2 = Number(cc2.value);
    let vcc3 = Number(cc3.value);
    let vefm = Number(efm.value);


    for (let child of table.children) {
        if (child.classList.contains("colored")) {
            let Id = child.getAttribute("id")
            for (let stagiaire of stagiaires) {
                if (stagiaire.id == Id) {
                   for (let i = 0; i < stagiaire.modules.length; i++) {
                    if (stagiaire.modules[i].libelle == vmod) {
                        stagiaire.modules[i].libelle = vmod;
                        stagiaire.modules[i].notes = [vcc1, vcc2, vcc3];
                        stagiaire.modules[i].efm = vefm;

                        let noteModule = Math.round(
                            (vcc1 + vcc2 + vcc3 + vefm * 3) / 6
                        );

                        stagiaire.modules[i].noteModule = noteModule;

                        stagiaire.noteGlobal = Math.round(
                            stagiaire.modules.reduce((acc, m) => acc + m.noteModule, 0) /
                            stagiaire.modules.length
                        );

                        break;
                }
                } 
                }   
            }
            console.log(stagiaires)
            Afficher();

        }
    }
})


btnSupprimer.addEventListener("click", function (e) {
    e.preventDefault()

    for(let child of table.children) {
        if (child.classList.contains("colored")) {
            var childID = child.getAttribute("id")
            for (let i=0; i<stagiaires.length;i++) {
                if (childID == stagiaires[i].id) {
                    stagiaires.splice(i,1)
                }
            break
            }
        }

    }

    
    Afficher();
    return

})



















