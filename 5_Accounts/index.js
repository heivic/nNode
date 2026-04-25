const inquirer = require("inquirer")
const chalk = require("chalk")
const fs = require("fs")


//base da aplicacao
operation()

function operation(){
    inquirer.prompt([
    {
        type: 'list',
        name: 'action',
        message: 'O que você deseja fazer?',
        choices: [
            'Criar Conta',
            'Consultar Saldo',
            'Depositar',
            'Sacar',
            'Sair'
        ],
        },
    ]).then((answer) => {
        const action = answer['action']

        if(action === 'Criar Conta'){
            createAccount()
        } else if (action === 'Depositar'){
            deposit()
        } else if (action === 'Consultar Saldo'){
            getAccountBalance()
        } else if (action === 'Sacar'){
            withdraw()
        } else if (action === 'Sair'){
            console.log(chalk.bgBlue.black("Obrigado por usar o Accounts.\b\nEncerrando..."))
            process.exit()
        }

    }).catch((err) => console.log(err))
}

//criacao de conta
function createAccount(){
    console.log(chalk.bgGreen.black('Obrigado pela confiança no nossa banco!'))
    console.log(chalk.green('Defina as opções da sua conta a seguir:'))
    //criacao de conta
    buildAccount()
}

function buildAccount(){
    inquirer.prompt([
        {
        name: "accountName",
        message: "Digite seu nome completo: ",
    },
    ]).then((answer) => {
        //salvando o nome de usuário
        const accountName = answer['accountName']
        console.info(accountName)

        //Registrando usuário usando json
        if(!fs.existsSync('accounts')){
            fs.mkdirSync('accounts')
        } 

        else if(fs.existsSync(`accounts/${accountName}.json`)){
            console.log(chalk.bgRed("Está conta já existe, por favor escolha outro nome")
        )
        buildAccount()
        return
        }
        
        fs.writeFileSync(`accounts/${accountName}.json`, '{"balance": 0}', function(err){
            console.log(err)
        },
    )
        console.log(chalk.green('Parabéns a sua conta foi criada!'))
        operation()
    })
    .catch((err) => console.log(err))
}

//adicione um valor para a conta do usuario
function deposit(){
    
    inquirer.prompt([{
        name: 'accountName',
        message: 'Qual o nome da sua conta?',
    }])
    .then((answer) => {
        
        const accountName = answer['accountName']

        //verificar se uma conta existe
        if(!checkAccount(accountName)) {
            return deposit()
        }

        inquirer.prompt([
            {
                name: "amount",
                message: "Quanto você deseja depositar?",
            },
        ]).then((answer) => {
            
            const amount = answer["amount"]

            //adicionar quantidade
            addAmount(accountName, amount)
            operation()

        }).catch((err) => console.log(err))

    }).catch((err) => console.log(err))
}


//funcao de verificacao
function checkAccount(accountName){
    if(!fs.existsSync(`accounts/${accountName}.json`)){
        console.log(chalk.bgRed.black('Está conta não existe, escolha outro nome! '))
        return false
    }

    return true
}

function addAmount(accountName, amount) {

    const accountData = getAccount(accountName)

    if(!amount){
        console.log(chalk.bgRed.black('Ocorreu um erro, tente novamente mais tarde!'))
        return deposit()
    }

    accountData.balance = parseFloat(amount) + parseFloat(accountData.balance)

    fs.writeFileSync(
        `accounts/${accountName}.json`,
        JSON.stringify(accountData),
        function (err) {
            console.log(err)
        },
    )

    console.log(chalk.bgGreen.black(`Foi depositado o valor de R$${amount} na sua conta!`))
}

function getAccount(accountName){
    const accountJSON = fs.readFileSync(`accounts/${accountName}.json`, {
        encoding: 'utf8',
        flag: 'r'
    })

    return JSON.parse(accountJSON)
}

//mostrar account balance
function getAccountBalance(){
    inquirer.prompt([{
        name: 'accountName',
        message: 'Qual o nome da sua conta?'
    }]).then((answer) =>{
        const accountName = answer["accountName"]

        //verifique se a conta existe
        if(!checkAccount(accountName)){
            return getAccountBalance()
        }        

        const accountData = getAccount(accountName)

        console.log(chalk.bgBlue.black(
            `Olá, o saldo da sua conta é de R$${accountData.balance}`
        ),
    )
    operation()

    }).catch((err) => console.log(err))
}

//sacar valor da conta do usuario
function withdraw(){
    inquirer.prompt([{
        name: 'accountName',
        message: 'Qual o nome da sua conta?'
    }]).then((answer) => {
        
        const accountName = answer['accountName']

        if(!checkAccount(accountName)){
            return withdraw()
        }

        inquirer.prompt([{
            name: 'amount',
            message: 'Quanto você deseja sacar?',
        }]).then((answer) => {

            const amount = answer['amount']

            removeAmount(accountName, amount)

        }).catch((err) => console.log(err))

    }).catch((err) => console.log(err))
}

function removeAmount(accountName, amount){

    const accountData = getAccount(accountName)

    if(!amount){
        console.log(chalk.bgRed.black('Ocorreu um erro, tente novamente mais tarde!')
        )
        return withdraw()
    }

    if(accountData.balance < amount) {
        console.log(chalk.bgRed.black('Valor Indisponível!'))
        return withdraw()
    }

    accountData.balance = parseFloat(accountData.balance) - parseFloat(amount)

    fs.writeFileSync(`accounts/${accountName}.json`,
        JSON.stringify(accountData),
        function(err){
            console.log(err)
        }
    )
    
    console.log(chalk.green(`Foi realizado um saque de R$${amount} na sua conta!`))
    operation()
}