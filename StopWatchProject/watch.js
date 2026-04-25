const timer = document.querySelector(".timer");
const play = document.getElementById("play");
const reset = document.getElementById("reset");
let seconds = 0;
let minutes = 0;
let hours = 0;
let leadingMinutes = "00";
let leadingHours = "00";
let leadingSeconds = "00";

let stopped = null;

function increment() {
    seconds ++
    if (seconds == 59) {
        seconds = 0
        minutes++
        if (minutes == 59) {
            minutes = 0
            hours++
        }
    }

    if (seconds < 10) {
        leadingSeconds = "0" + seconds.toString()
    }else{
        leadingSeconds = seconds
    }
    if (minutes < 10) {
        leadingMinutes = "0" + minutes.toString()
    }else {
        leadingMinutes = minutes
    }
    if (hours < 10) {
        leadingHours = "0" + hours.toString()
    }else{
        leadingHours = hours;
    }
    timer.textContent = `${leadingHours}:${leadingMinutes}:${leadingSeconds}`
}

play.addEventListener("click" , function() {
    
    if (play.getAttribute("id") == "play") {
    intervalId = setInterval(increment, 900);
    play.setAttribute("id", "pause");
    play.className = "fa-solid fa-pause";
    }
    
    else if (play.getAttribute("id") == "pause") {
    clearInterval(intervalId);

    play.setAttribute("id", "play");
    play.className = "fa-solid fa-play";
}
    

})


reset.addEventListener("click" , function() {
    clearInterval(intervalId)
    seconds = 0;
    minutes = 0;
    hours = 0;
    timer.textContent = "00:00:00"
    play.className = "fa-solid fa-play"
    play.setAttribute("id", "play")
})

