const express = require('express')
const app = express()
const port = '3000'

//middleware
const path = require('path')

const basePath = path.join(__dirname, 'template')

app.get('/users/:id', (req, res) => {
    const id = req.params.id

    //Leitura da tabela users
    console.log(`Estamos buscando pelo usuario: ${id}`)

    res.sendFile(`${basePath}/users.html`)
})

app.get('/', (req, res) => {
    res.sendFile(`${basePath}/index.html`)
})

app.listen(port, () => {
    console.log(`Servidor rodando na portas ${port}, Atualizado`)
})