const chalk = require("chalk")

const nota = 2

if(nota > 6){
    console.log(chalk.green("Parabéns você tirou", nota))
} else {
    console.log(chalk.red("Você precisa estudar mais, você tirou", nota))
}