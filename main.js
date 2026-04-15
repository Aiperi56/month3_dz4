const numbers = [5, 10, 15, 20, 25]

numbers.push(6)
console.log(numbers)

numbers.shift()
console.log(numbers)

const even = numbers.filter(num => num % 2 === 0)
console.log(even)

const multi = numbers.map(num => num * 5)
console.log(multi)

const sort = numbers.slice().sort((a, b) => - b)
console.log(sort)

const celebrities = [
    {name: 'Michael Jackson', age: 50, role: 'singer'},
    { name: 'Cristiano Ronaldo', age: 39, role: 'footballer' },
    { name: 'Billie Eilish', age: 22, role: 'singer' },
    { name: 'Tom Holland', age: 27, role: 'actor' },
    { name: 'Zendaya', age: 27, role: 'actress' },
    { name: 'Justin Bieber', age: 30, role: 'singer' },
    { name: 'Millie Bobby Brown', age: 20, role: 'actress' },
    { name: 'Lionel Messi', age: 37, role: 'footballer' },
    { name: 'Emma Watson', age: 34, role: 'actress' },
    { name: 'Jaden Smith', age: 26, role: 'actor' }
]

const names = celebrities.map(person => person.name)
console.log(names)

const info = celebrities.map(person => person.name + ' is a ' + person.role)
console.log(info)

const old = celebrities.reduce((acc, person) => {
    return person.age < acc.age ? person : acc
})
const young = celebrities.reduce((acc, person) => {
    return person.age < acc.age ? person : acc
})
const ageDiff = old.age - young.age

console.log(old)
console.log(young)
console.log(ageDiff)

const teenager = celebrities.some(person => person.age < 18)
console.log(teenager)

const adult = celebrities.some(person => person.age > 20)
console.log(adult)