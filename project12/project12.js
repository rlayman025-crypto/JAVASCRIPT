const openBtn = document.querySelector(".btn-open");
const closeBtn = document.querySelector(".btn-close");
const modal = document.querySelector(".model");
const overlay = document.querySelector(".container")
openBtn.addEventListener("click" , function() {
    modal.style.display = "flex"
    overlay.style.display = "block";
    
})

closeBtn.addEventListener("click" , function(){
    modal.style.display = "none";
    overlay.style.display = "none"
})

window.addEventListener("click" , function(e){
    if (e.target === overlay) {
        overlay.style.display = "none";
    }
})