const formCadastro = document.getElementById("formCadastro");

// Cria uma variavel para receber a URL da Requisição API
const API_URL = "http://localhost:3000"

// use localhost para desenvolvimento local
//use o lind do render para produção / quandop publicar o site

if(formCadastro){
    formCadastro.addEventListener("submit", async function(evento){
        evento.preventDefault() //evita que o form atualize a página

        const nome = document.getElementById("nomeCadastro").value;
        const email = document.getElementById("emailCadastro").value;
        const senha = document.getElementById("senhaCadastro").value;
        const confirmaSenha = document.getElementById("confirmeCadastro").value;
        const mensagem = document.getElementById("mensagemCadastro")

        //acessar o parágrafo e limpar ele
        mensagem.textContent = ""

        // VALIDAÇÃO -Campo vazio > interrompe
        if(!nome || !email || !senha || !confirmaSenha){
            mensagem.textContent = "Preencha todos os campos"
            return
        }
        //VALIDAÇÃO -Senhas diferentes > interrompe
        if(senha !== confirmaSenha){
            mensagem.textContent = "As senhas não são iguais"
            return
        }
    

    try{
        //Enviar os dados para o servidor
        const resposta = await fetch(`${API_URL}/cadastro`, {
            method: "POST",
            headers: {"content-type":"aplication/json"},
            body: JSON.stringify({nome,email,senha})
        });

        // Lê A resposta como objeto JS
        const dados = await resposta.json();

        //Exibe mensagem de sucesso JS
        mensagem.textContent = dados.mensagem || dados.erro

        //200 - 299 = sucesso > limpa o form
        if(resposta.ok){
            formCadastro.reset()
        }
    }catch(erro){
        mensagem.textContent = erro
    }

 })

const formLogin = document.getElementById("formLogin")

if(formLogin){
    //escuta o envio form
    formLogin.addEventListener("submit", async function(event){
        event.preventDefault(); //Cancela o recarregamento

        // Lê o que o usuário digitou
        const email = document.getElementById("emailLogin").value;
        const senha = document.getElementById("senhaLogin").value;
        const mensagem = document.getElementById("mensagemLogin");
        mensagem.textContent = ""; // apaga mensagem no paragrafo

        //VALIDAÇÃO DE CAMPOS OBRIGATORIOS
        if(!email || !senha){
            mensagem.textContent = "Preencha e-mail e senha"
            return
        }

        try{
            //Envia os dados par a o servidor via POST
            const resposta = await fetch(`{API_URL}/login`,{
                method: "POST",
                headers:{"Content-type":"application/json"},
                credentials: "include",
                  //Necessario para os cookir da sessão funcionar
                body: JSON.stringify({email,senha})
            })

            //Lê a resposta do servidor como objeto JSON
            const dados = await resposta.json();

            //exibe a mensagem de sucesso ou erro retornada pela API
            mensagem.textContent = dados.mensagem || dados.erro
            
            // Login OK -> redireciona para página de cursos
            if(resposta.ok){
                window.location.heref = "../PAGES/cursos.html";
            }
        } catch(erro){
            console.log(erro);
            mensagem.textContent="Erro ao conectar  com o servidor!"
                //aparece no paragrafo para o usuário
        }
    })
}
 }
