// let caught = 5 * 5;
// console.log(caught * caught)
// let one=1 , two =2 ;
// console.log(one + two);

// let thenumber = Number(prompt("Pick a number"));
// if (!Number.isNaN(thenumber)) {
//     console.log("your number is the square root of " + thenumber * thenumber);
    
// }else {
//     console.log("Hey why didn't u give me a number")
// }

let note = 15;
let mention;

/* AND: &&
OR: ||
NOT: !
Egalite: ==
*/

if(note >= 10 && note < 12 ) {
    mention = "Passable"
}
else if (note >= 12 && note < 14 ){
    mention = "Assez-bien"

}
else if (note >=14  && note < 16) {
    mention= "bien"
}
else if (note >= 16) {
    mention= "Tres bien"
}
else {
    console.log("Verifier la note donnee")
}
console.log(mention)


let vdate = new Date();
let jour= ""
switch (vdate.getDay()) {
    case 0:
        {
            jour ="Dimanche";
            break;
        }
    case 1:
        {
            jour ="Lundi";
            break;
        }
    case 2:
        {
            jour ="Mardi";
            break;
        }
    case 3:
        {
            jour ="Mercredi";
            break;
        }
    case 4:
        {
            jour ="Jeudi";
            break;
        }
    case 5:
        {
            jour ="Vendredi";
            break;
        }
    case 6:
        {
            jour ="Samedi";
            break;
        }
    default :
        {
            console.log("Not a correct day")
        }
}
console.log(jour)

const fruits=["orange" , "watermellon" , "apple" , "Kiwi"]

// Les Boucles
for (i=0; i<= fruits.lenght - 1; i++){
    console.log(fruits[i])
}


fruits.forEach(function(item){
    console.log(item);
}
)

let m = 0;
while (m <= 10){
    m +=1
    if (m == 5){
        continue;
    }
    console.log(m)
}
let x = 10;
do {
    x = x + 1
    console.log("do " , x)

}while(x > 0)