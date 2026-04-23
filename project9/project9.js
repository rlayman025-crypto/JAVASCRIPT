const form = document.querySelector("form");
const submitButton = document.querySelector("#ajouter");
const table = document.querySelector("tbody");
const tablerow = document.getElementsByTagName("tr")


let stagiaires = [];
let i = 0
function afficher(array) {
	table.innerHTML = ""
	for (let stagiaire of array) {
		let s=  document.createElement("tr");
		s.setAttribute("id", stagiaire.id)
		i++
		let tid = document.createElement("td");
		tid.innerHTML = stagiaire.id
		let tnom = document.createElement("td");
		tnom.innerHTML = stagiaire.nom
		let tprenom = document.createElement("td");
		tprenom.innerHTML = stagiaire.prenom
		let tage = document.createElement("td");
		tage.innerHTML = stagiaire.age
		s.append(tid);
		s.append(tnom)
		s.append(tprenom)
		s.append(tage)
		let tmodule = document.createElement("td")
		tmodule.innerHTML = ""
	for (item of stagiaire.modules) {
		
		tmodule.innerHTML += `<div class="module-box">
				<strong>${item.libelle}</strong>

				CC1: ${item.notes[0]} | CC2: ${item.notes[1]} | CC3: ${item.notes[2]} | EFM: ${item.efm} || NoteModule : ${item.noteModule}
			</div><br>`
		
	}
	tmodule.innerHTML +=`<div class="module_box">
				<strong>Note Générale : ${stagiaire.noteGlobal}</strong>
			</div>`
	s.append(tmodule)
	table.append(s);
	}
	
	}


form.addEventListener("submit" , (e) => {
	e.preventDefault()
	const vid = document.querySelector("#id").value
	const vnom = document.querySelector("#nom").value
	const vprenom = document.querySelector("#prenom").value
	const vage = document.querySelector("#age").value
	const vmodule = document.querySelector("#module").value
	const vcc1 = Number(document.getElementById("cc1").value)
	const vcc2 = Number(document.getElementById("cc2").value)
	const vcc3 = Number(document.getElementById("cc3").value)
	const vefm = Number(document.getElementById("efm").value)
	
	let noteModule = Math.round(([vcc1, vcc2, vcc3].reduce((acc, x) => acc + x) + vefm * 3) / 6);
	let noteGlobal = 0;
	for (let i = 0;i < stagiaires.length;i++) {
		if (vid == stagiaires[i].id) {
			stagiaires[i].modules.push({libelle: vmodule , notes: [vcc1,vcc2,vcc3], efm: vefm, noteModule: noteModule})
			stagiaires[i].noteGlobal = Math.round(stagiaires[i].modules.reduce((acc, m) => acc + m.noteModule, 0) / stagiaires[i].modules.length);
			console.log(stagiaires)
			table.lastChild.innerHTML = ""
			afficher(stagiaires)
			return
		}
	}
	let stagiaire = {id: vid, nom: vnom, prenom: vprenom, age: vage,modules: [{libelle: vmodule , notes: [vcc1,vcc2,vcc3], efm: vefm}] };
	stagiaire.modules[0].noteModule = noteModule;
	
	for (item of stagiaire.modules) {
		noteGlobal += item.noteModule / stagiaire.modules.length
	}
	stagiaire.noteGlobal = noteGlobal ;
	stagiaires.push(stagiaire)
	console.log(stagiaires)
	afficher(stagiaires)	
})


document.querySelector("table").addEventListener("click" , function(e) {
	const target = e.target
	let vid = document.querySelector("#id")
	let vnom = document.querySelector("#nom")
	let vprenom = document.querySelector("#prenom")
	let vage = document.querySelector("#age")
	let vmodule = document.querySelector("#module")
	let vcc1 = document.getElementById("cc1")
	let vcc2 = document.getElementById("cc2")
	let vcc3 = document.getElementById("cc3")
	let vefm = document.getElementById("efm")
	console.log(target)
	for (let item of table.children) {
		if (item.classList.contains("colored")) {
			item.classList.remove("colored")
		}
	}
	if (target.matches("td")) {
		target.parentElement.classList.add("colored")
		for (let st of stagiaires) {
			if (st.id == target.parentElement.getAttribute("id")) {
				vid.value = st.id;
				vnom.value = st.nom;
				vprenom.value = st.prenom
				vage.value = st.age
				vmodule.value = st.modules[0].libelle
				vcc1.value = st.modules[0].notes[0]
				vcc2.value = st.modules[0].notes[1]
				vcc3.value = st.modules[0].notes[2]
				vefm.value = st.modules[0].efm
				
				document.querySelector("#modifier").addEventListener("click" , function(e) {
					st.id = vid.value;
					st.nom = vnom.value
					st.prenom = vprenom.value
					st.age = vage.value

					
					st.modules[st.modules.findIndex(m => m.libelle === vmodule.value)].notes[0] = vcc1.value
					st.modules[st.modules.findIndex(m => m.libelle === vmodule.value)].notes[1] = vcc2.value
					st.modules[st.modules.findIndex(m => m.libelle === vmodule.value)].notes[2] = vcc2.value
					st.modules[st.modules.findIndex(m => m.libelle === vmodule.value)].efm = vefm.value
					let noteModule = (Number(vcc1.value) + Number(vcc2.value) + Number(vcc3.value) + Number(vefm.value) * 3 ) / 6
					st.modules[st.modules.indexof(vmodule.value)].noteModule = noteModule

					let noteGlobal = 0
					for (let item of st.modules) {
						noteGlobal += item.noteModule / st.modules.length
					}
					st.noteGlobal = noteGlobal
					afficher(stagiaires)
				})
				
	}
	}
}})