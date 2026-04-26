const express = require('express')
const app = express()
const path = require('path')
const basePath = path.join(__dirname, 'template')
const page = require('./pages')

const port = '5000'



app.use(express.static('public'))

app.use('/', page)


app.listen(port,  ()=> {
    console.log(`Server rodando na porta ${port}`)
})