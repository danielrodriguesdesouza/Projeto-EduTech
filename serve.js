// Imposta o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// Cria o servidor (como ligar um pc)
const app = express();

// ativa o CORS - libera a comunicação entre front-ends e back-end
app.use(cors());

// Ativa o leitor de JSON - permite entender os dados recebidos sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato,essa função executa 
app.post("/contato",(req,res) => {
    //req-body contém os dados enviados pelo form (nome,email,mensagem)
    console.log(req.body) // Mostra os dados no terminal pra você ver

// Envia uma resposta de volta para o navegador
res.send("Mensagem recebida com sucesso!");
});

app.post("/cadastro",(req,res) => {

})

app.post("/login",(req,res) => {

})
// Inicia o servidor na porta 3000 Depois disso,o servidor "ouvindo" por novas mensagens
app.listen(3000, ()=>{
    console.log("Servidor rodando em http://localhost:3000");
})