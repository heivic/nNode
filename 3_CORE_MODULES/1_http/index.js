const http = require('http')

const port = 2000

//criando servidor
const server = http.createServer((req, res) => {
    res.write("Oi HTTP")
    res.end()
})


//funcao de callback
server.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`)
})