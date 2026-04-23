document.querySelector(".submit").addEventListener("click", charger);

function charger() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", "stagiaires.json", true);
    xhr.onreadystatechange = function() {
        if (this.readyState ==4 && this.status == 200) {
            let responseData = JSON.parse(this.responseText)
        }
    }
    xhr.send();
    console.log("test")
}
