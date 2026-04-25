const btns = document.querySelectorAll(".sign");

btns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const answer = e.currentTarget.parentElement.nextElementSibling;

    answer.classList.toggle("show");

    e.currentTarget.textContent =
      answer.classList.contains("show") ? "-" : "+";
  });
});