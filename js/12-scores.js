const scores = [45, 80, 67, 90, 52]

let sum = 0;
for (const i of scores) {
    sum = sum + i;
}
console.log(sum);

const avg = sum / scores.length
console.log(avg);