for (let counter = 1; counter <= 100; counter++) {
    if (counter % 5 == 0 && counter % 3 == 0 ) {
        console.log("FizzBuzz")
        continue
    }
    else if (counter % 3 == 0){
        console.log("Fizz")
        continue
    }else if (counter % 5) {
        console.log("Buzz")
        continue
    }
}