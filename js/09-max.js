
function findMax(a,b,c) {
    if (a >= b && a >= c) {
        return a
    }
    if (b >= a && b >= c) {
        return b
    }
    if (c >= a && c >= b) {
        return c
    }
}

console.log(findMax(9,2,3))
console.log(findMax(2,9,3))
console.log(findMax(2,3,9))
console.log(findMax(5,5,1))
console.log(findMax(-3,-2,-1))
console.log(findMax(7, 7, 7));
console.log(findMax(5, 1, 5));