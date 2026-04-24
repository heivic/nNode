const fs = require('fs')

const ArqAnt = "b.txt"
const ArqNov = "renomeado.txt"

fs.rename(ArqAnt, ArqNov, (err) => {
    if(err){
        console.log(`Erro: ${err}`)
        return
    } else {
        console.log('Nome do arquivo alterado')
    }
})