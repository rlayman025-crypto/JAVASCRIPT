const btn = document.querySelector(".sign");

btn.addEventListener("click", function(e) {
    e.currentTarget.classList.toggle("clicked")
    if (e.currentTarget.innerContent == "+") {
        e.currentTarget.innerContent = "-"
    }
    else {
        e.currentTarget.innerContent = "+"
    }
})