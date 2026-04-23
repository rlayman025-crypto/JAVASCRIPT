let students = [];

const form = document.querySelector("form")

form.addEventListener("submit" , function(event) {
    event.preventDefault();
    const FirstName = document.getElementById("firstname");
    const LastName  = document.getElementById("lastname");
    const Age = document.getElementById("age")
    const savebtn = document.getElementById("enregistrer")


    const student = {
        firstName: FirstName.value ,
        LastName: LastName.value,
        Age: Number(Age.value)
    }

    students.push(student)

    FirstName.value = ""
    LastName.value = ""
    Age.value = ""

    for(i in students) {
        console.log("\n\n")
        console.log("Student", i+1, ": ")
        console.log("First Name: ",students[i].firstName)
        console.log("Last Name: ",students[i].LastName)
        console.log("Age: ",students[i].Age)
    
    }
})



