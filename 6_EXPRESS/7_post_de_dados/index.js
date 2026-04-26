const express = require('express')
const app = express()
const port = '3000'

//middleware
const path = require('path')

//ler o corpo da requisicao
app.use(
    express.urlencoded({
        extended: true,
    }),
)

app.use(express.json())

const basePath = path.join(__dirname, 'template')

app.get('/users/add', (req, res) => {
    
    res.sendFile(`${basePath}/userform.html`)
})

app.post('/users/save', (req, res) => {
    const name = req.body.name
    const age = req.body.age

    console.log(`O seu nome e ${name} e ele tem ${age} anos`)

    res.sendFile(`${basePath}/userform.html`)
})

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
