const input = require("inquirer");

input.prompt([{
    name: 'p1', 
    message: "Qual a primeira nota?"
},
{
    name: 'p2', 
    message: "Qual a segunda nota?",
},
]).then((answers) => {
    let media = ((parseInt(answers.p1) + parseInt(answers.p2)) / 2)
    console.log(`O resultado da media de ${answers.p1} e ${answers.p2} é ${media}`)
})
.catch((err) => console.log(err))   