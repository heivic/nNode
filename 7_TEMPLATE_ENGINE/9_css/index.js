const express = require('express')
const exphbs = require('express-handlebars')

const app = express()

const hbs = exphbs.create({
    partialsDir: ['views/partials'],
})

app.engine('handlebars', hbs.engine)
app.set('view engine', 'handlebars')

app.use(express.static('public'))


app.get('/dashboard', (req, res) => {

    const items = ["item a", "item b", "item c"]

    res.render('dashboard', {items})
})

app.get('/post', (req, res) => {
    const post = {
        title: 'Aprender Node.js',
        category: 'JavaScript',
        body: 'Este artigo vai te ajudar aprender Node.JS',
        comments: 4,
    }

    res.render('blogpost', {post})
})

app.get('/blog', (req, res) => {
    const posts = [
        {
            title: "Aprendendo Node.js",
            category: 'JavaScript',
            body: "Teste",
            comments: 4
        },

        {
            title: "Aprendendo Python",
            category: 'Python',
            body: "Teste",
            comments: 5
        },

        {
            title: "Aprendendo PHP",
            category: 'PHP',
            body: "Teste",
            comments: 10
        },

    ]

    res.render("blog", { posts })
})

app.get('/', (req, res) => {
    const user = {
        name: "Fábio",
        surname: "Santos",
        age: "21"
    }

    const palavra = "Teste"

    const auth = false

    const approved = false

    res.render('home', {user: user, palavra, auth, approved})
})


app.listen(3000, ()=> {
    console.log("App funcionando")
})