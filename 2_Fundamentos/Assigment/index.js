const chalk = require('chalk')
const inquierer = require('inquirer')


inquierer.prompt(
    [
    {name: 'n1', message: 'Qual seu nome?',}, 
    {name: 'old', message: 'Qual sua idade?'}
]
).then((answers) => {
    console.log(chalk.bgYellow(chalk.black(`Certo ja entendi, seu nome e ${answers.n1} e sua idade e ${answers.old}`)))
}).catch((err) => {
    console.log(`houve um error ${err}`)
})