const fs = require('fs')

fs.unlink('a.txt', (err) => {
    if(err){
        console.log(`O programa apresentou o erro ${fs}`)
        return
    } else{
        console.log(`arquivo removido`)
    }

})