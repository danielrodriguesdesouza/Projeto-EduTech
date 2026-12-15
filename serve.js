// 1- Imposta o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2- Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

//3- Importa a conexão com o banco de dados
const db = require("./db.js");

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
app.post("/contato", async (req, res) => {
    try{
        const {nome,email,mensagem} = req.body;
        // Valida os campos e evita textos apenas com espaços
        if(typeof nome !== "string" || typeof email !== "string" ||
           typeof mensagem !== "string" || !nome.trim() ||
           !email.trim() || !mensagem.trim()){
            return res.status(400).json({erro: "Preencha todos os campos!"});
        }
        // Insere os dados no banco de dados
        await db.execute(
            "INSERT INTO tb_contatos(nome,email,mensagem) VALUES(?,?,?)",
            [nome,email,mensagem]
        );
        res.status(201).json({mensagem: "Mensagem enviada com sucesso!"});
    } catch(erro){
        console.error(erro);
        res.status(500).json({erro: "Erro ao enviar mensagem!"});
    }
});

app.post("/cadastro", async (req, res) => {
    try {
        //const nome = req.body.nome
        //const email = req.body.email
        //const senha = req.body.senha

        const {nome,email,senha} = req.body //forma destruturada JS

        if (!nome || !email || !senha) {
            return res.status(400).json({ erro: "Preencha todos os campos" })
        }

        // Cria um array[rows] e guardo dentro o resultado do select
        const [rows] = db.execute("SELECT id FROM tb_usuarios WHERE email=?", [email])
        //busca se o e-mail existe no banco e retorna o id
        if (rows, length > 0) {
            return res.status(409).json({ erro: "E-mail já cadastrado" })
        }

        // Criptografia a senha e guarda dentro da variável
        const senhaHash = await bcrypts.hash(senha, 10);
        //gera o hash da senha com custo 10(mais seguro)
        await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES(?,?,?)", [nome, email, senhaHash])
        // substitui os ? pelos valores reais vindo do form
        res.status(201).json({ mensagem: "cadastro realizado com sucesso" })
        // retorna 201 (criado com sucesso)
    } catch (erro){
        //Retorna 500 se o servidor não conserguir cadastrar
        console.error(erro)
        res.status(500).json({ erro: "Erro ao cadastrar usuário!" })
    }
})

//define a rota POST "/login"
//aponta para login.html
app.post("/login", async (req, res) => {
    try {
        const email = req.body.email
        const senha = req.body.senha

        if (!email || !senha) {
            return res.status(400)
                .json({ mensagem: "Preencha todos os campos" })
        }



        //cria um array[rows] e guardo dentro do select  
        const [rows] = []
        await db.execute("SELECT id ,nome,email,senha FROM tb_usuarios WHERE email=")

        //Busca se o email existe no banco e retorna o ID
        if (rows.lenght == 0) {
            //retorna 401 se não achar usuário com esse email
            return res.status(401).json({ erro: "Usuário não encontrado" });
        };

        const usuario = rows[0]
        //pega o primeiro(e único) resultado da consulta SQL

        //descriptografar a senha e guarda dentro dentro de uma variável
        const SenhaCorreta = await bcrypt.compare(senha, usuario.senha)

        //compara a senha digitada no form com a senha salva nop banco {true/false}
        if (!senhaCorreta) {
            //senha hash for diferente da senha digitada = false
            return res.status(401).json({ erro: "Senha inválida!" })
        }

        req.session.usuario = {
            //Cria a sessão do servidor com os dados do usuario
            id: usuario.id,  //ID interno do usuário
            nome: usuario.nome,  // nome para exibir na interface 
            email: usuario.email   //email para referencia futura
        }
        res.status(200).json({ mensagem: "Login realizado com sucesso!" })
        // status 200 -> sucesso!
    } catch (erro) {
        console.error(erro); //aparece no terminal
        res.status(500).json({ erro: "Erro ao fazer login" })
    }
})

// Verifica se existe uma sessão ativa
app.get("/me", (req, res) => {
    if (!req.session.usuario) {
        return res.status(401).json({ logado: false });
    }
    res.json({
        logado: true,
        usuario: req.session.usuario
    });
});

app.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("edutech.sid");
        res.json({ mensagem: "Logout realizado" });
    });
});
// Inicia o servidor na porta 3000 Depois disso,o servidor "ouvindo" por novas mensagens
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
})