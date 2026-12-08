// 1- Imposta o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2- Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

//3- Importa a conexão com o banco de dados
const db = require("../db.js");

//4- Importar o session que permite gerenciar sessôes de usuário
const session = require("express-session");

//5- Importa o bcryptjs - para criptografar e comparar senhas
const bcrypts = require("bcryptjs");

// 6- Cria o servidor (como ligar um pc)
const app = express();

// 7- ativa o CORS - libera a comunicação entre front-ends e back-end
app.use(cors());

// 8- Ativa o leitor de JSON - permite entender os dados recebidos sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato,essa função executa 
app.post("/contato",(req,res) => {
    //req-body contém os dados enviados pelo form (nome,email,mensagem)
    console.log(req.body) // Mostra os dados no terminal pra você ver

// Envia uma resposta de volta para o navegador
res.send("Mensagem recebida com sucesso!");
});

app.post("/cadastro",async (req,res) => {
    try{
        //const nome = req.body.nome
        //const email = req.body.email
        //const senha = req.body.senha

        const {nome,email,senha} = req.body //forma destruturada JS

        if(!nome || !email || !senha){
            return res.status(400).json({erro:"Preencha todos os campos"})
        }

        // Cria um array[rows] e guardo dentro o resultado do select
        const [rows] = db.execute("SELECT id FROM tb_usuarios WHERE email=?",[email])
        //busca se o e-mail existe no banco e retorna o id
        if(rows,length > 0){
            return res.status(409).json({erro:"E-mail já cadastrado"})
        }

        // Criptografia a senha e guarda dentro da variável
        const senhaHash = await bcrypts.hash(senha,10);
        //gera o hash da senha com custo 10(mais seguro)
        await db.execute("INSERT INTO tb_usuários(nome,email,senha) VALUES(?,?,?)",[nome,email,senhaHash])
            // substitui os ? pelos valores reais vindo do form
            res.status(201).json({mensagem: "cadastro realizado com sucesso"})
            // retorna 201 (criado com sucesso)
    }catch{
        //Retorna 500 se o servidor não conserguir cadastrar
        console.error(erro)
        res.status(500).json({erro:"Erro ao cadastrar usuário!"})
    }
})

app.post("/login",(req,res) => {

})
// Inicia o servidor na porta 3000 Depois disso,o servidor "ouvindo" por novas mensagens
app.listen(3000, ()=>{
    console.log("Servidor rodando em http://localhost:3000");
})