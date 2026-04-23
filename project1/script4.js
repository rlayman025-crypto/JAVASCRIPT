const fruits = ["Orange" , "Watermellon" , "Apple" , "Kiwi"];

// Les Boucles
for (i=0; i<= fruits.length - 1; i++){
    console.log(fruits[i])
}

for(item of fruits) {
    console.log(item)
} 
for(i in fruits) {
    console.log(i)
    console.log(fruits[i])
}