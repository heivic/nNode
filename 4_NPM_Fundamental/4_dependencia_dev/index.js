const _ = require('lodash');
const chalk = require('chalk')

const a = [1, 2, 3, 4];
const b = [2, 4, 6, 8];

const dif = _.difference(a, b)

console.log(chalk.red.bold(dif))


//npm install --save-dev (para salvar como dependencia de desenvolvimento)
//npx npm-check-updates