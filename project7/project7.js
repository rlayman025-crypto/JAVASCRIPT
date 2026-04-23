document.querySelector("#btnAjouter").onclick = function() {
   const vnom = document.querySelector("#txtNom");
    const vspan = document.querySelector("#errNom");
    if (!vnom.value ) {
        vspan.textContent = "vuiellez entrez un nom";
        vspan.style.color = "red"
    } 
    else {
        vspan.textContent = ""
    }
}

