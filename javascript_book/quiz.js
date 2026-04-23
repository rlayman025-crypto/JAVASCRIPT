let questions = [
    {question:"who is ayman rilo??",options: ["badass",'fuckup','average'], answer:0},
    {question:"why is ayman rilo a badass??",options: ["talent",'luck','hardwork'], answer:2},
    {question:"how old is ayman rilo??",options: ["12","18","19"], answer:2}
]

function test(questions) {
    for (let q of questions) {
        console.log(q.question)
        let i = 0
        while (i<q.options.length) {
            console.log(`${i+1}- ${q.options[i]}`)
        }
        let answer = Number(prompt(">>enter a number"))
    }
}



const stagiaires = [{id:1,nom:"ELKADIRI", prenom: "Najat", cc1:12, cc2:17, efm:11},
                    {id:1,nom:"FEYD", prenom:"Meryem", cc1:15, cc2:14, efm:19},
                    {id:1,nom:"ELFAKIRI",prenom:"Meryem", cc1:11, cc2:14, efm:14},
                    {id:1,nom:"MOUMNI",prenom:"Aymen", cc1:16, cc2:17, efm:18}
                    ]

let notes_stagiaires = stagiaires.map((item) => {
    let note_module = Math.round((((item.cc1 + item.cc2) / 2) + item.efm) / 3)
    return {nom: item.nom, note_module : note_module}
})

console.log(notes_stagiaires)