const http = require('http')
const url = require('url')

const port = 3000

const server = http.createServer((req, res) => {

    const urlInfo = require('url').parse(req.url, true)
    const name = urlInfo.query.name

    res.statusCode = 200
    res.setHeader('Content-Type', 'Text/html')

    if(!name){
        res.end(
            '<h1>Preencha o seu nome:<form method="GET"><input type="text" name="name"></input></form></h1>'
        )
    } else {
        res.end(`<h1> Seja bem vindo! ${name}`)
    }

})

server.listen(port, ()=> {
    console.log(`Servidor rodando na porta ${port}`)
}
)