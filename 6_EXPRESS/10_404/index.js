const express = require('express')
const app = express()
const port = '3000'

//middleware
const path = require('path')

const users = require('./users')

//ler o corpo da requisicao
app.use(
    express.urlencoded({
        extended: true,
    }),
)

app.use(express.json())

// arquivos estaticos css
app.use(express.static('public'))   

const basePath = path.join(__dirname, 'template')

app.use('/users', users)

app.get('/', (req, res) => {
    res.sendFile(`${basePath}/index.html`)
})

app.use(function(req, res, next){
    res.status(404).sendFile(`${basePath}/404.html`)
})

app.listen(port, () => {
    console.log(`Servidor rodando na portas ${port}, Atualizado`)
})
