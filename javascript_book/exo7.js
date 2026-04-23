let whatever_list = [1,2,3,4];

let mirror_list = function(array) {
    constant = null
    for (let i =0; i < 2; i++) {
        constant = array[0]
        array.shift(0)
        array.push(constant)
    }
    return array
}
console.log(mirror_list([...whatever_list]))

let reverse_list = function(array) {
    let first_i = 0;
    let last_i = array.length - 1;

    while (first_i < last_i) {
        let temp = array[first_i]
        array[first_i] = array[last_i]
        array[last_i] = temp

        first_i++
        last_i--
    }

    return array
}
console.log(reverse_list([...whatever_list]))



