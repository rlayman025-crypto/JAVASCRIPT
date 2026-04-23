function isEven(number) {
    if (number >= 0) {
        if (number == 0) {
            return true
        }
        else if (number == 1){
            return false
        }
        else {
            return isEven(number - 2)
        }
    }
    else if (number < 0) {
        return "we only accept positive whole number arguments"
    } 
}
console.log(isEven(8))



