const readline = require("readline").createInterface({
    input:  process.stdin,
    output: process.stdout,
})


readline.question("Quase seu nome? ", (nome) => {
    console.log(`Legal, prazer em conhecer-lo ${nome}`)
    readline.close()
})