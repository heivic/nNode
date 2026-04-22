//nome

console.log(process.argv)

console.log(process.argv[1])

const args = process.argv.slice(1)

console.log(args)

const nome = args[1]

console.log(`Olá ${nome}`)
