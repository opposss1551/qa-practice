const scores = [45, 80, 67, 90, 52]

const old = scores.filter(age => age >= 50)
const newscores = scores.map(age => age + 5)

console.log(old)
console.log(newscores)