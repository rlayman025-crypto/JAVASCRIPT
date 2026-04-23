let range = function(start,end,step){
    let array = []
    let num = start
    while (num <= end) {
        array.push(num)
        if (step) {
            num += step
        }else {
            num += 1
        }
    }
    return array
}

let sum = function(array) {
    let total = 0
    for (let num of array) {
        total += num
    }
    return total
}
console.log(sum(range(1,10)))