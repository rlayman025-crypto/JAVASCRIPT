const parent = document.querySelector(".section-1")
document.querySelector(".creer-titre").addEventListener("click",()=> {
    const xtitre = document.createElement("h1")
    xtitre.innterText = "DD102 - js";
    xtitre.style.color = "lightblue";
    xtitre.style.textAlign = "center";
    parent.append(xtitre);
})

document.querySelector(".btn-supprimer").addEventListener("click",() => {
    const h1Delete = document.querySelector(".h1-delete").remove()
})

document.querySelector(".btn-remplacer").addEventListener("click", function() {
    const parent = document.querySelector(".section-1");
    const anc = document.querySelector(".paragraph-1")
    const vtitre  = document.createElement("h1")
    vtitre.innterText = "This is an example";
    parent.replaceChild(vtitre, anc)
})

document.querySelector(".btn-creer-contenue").addEventListener("click", () => {
    const vContainer = document.createElement("div");
    vContainer.classList.add("container")
    vContainer.classList.add("container")
    document.body.append(vContainer)

    const vsection = document.querySelector(".section-1")
    vsection.setAttribute("title", "this is a section")

    vContainer.style.width = "100px"
    vContainer.style.height = "100px"
    vContainer.style.backgroundColor = "red"
})
