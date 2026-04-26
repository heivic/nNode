const express = require('express')
const router = express.Router()
const path = require('path')


const basePath = path.join(__dirname, '../template')

router.get('/add', (req, res) => {
    
    res.sendFile(`${basePath}/userform.html`)
})

router.post('/save', (req, res) => {
    const name = req.body.name
    const age = req.body.age

    console.log(`O seu nome e ${name} e ele tem ${age} anos`)

    res.sendFile(`${basePath}/userform.html`)
})

router.get('/:id', (req, res) => {
    const id = req.params.id

    //Leitura da tabela users
    console.log(`Estamos buscando pelo usuario: ${id}`)

    res.sendFile(`${basePath}/users.html`)
})


module.exports = router