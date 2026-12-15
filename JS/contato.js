// Pega o formulario pelo ID que colocamos no HTML //
const form = document.getElementById("formContato");

// Fica "ouvindo" o momento em que usuário clica em "Enviar"
form.addEventListener("submit", async function (event) {
    //Impede que página recarregue (comportamento padrão do form no html)
    event.preventDefault();

    // Lê o que o usuário digitou em cada campo
    const nome = document.getElementById("nomeContato").value;
    const email = document.getElementById("emailContato").value;
    const mensagem = document.getElementById("mensagemContato").value;

    // agrupa os dados em um OBJETO (como uma caixinha organizado)
    const novaMensagem = { nome, email, mensagem };



    // ENVIO DOS DADOS PARA  O SERVIDOR E RESPOSTA
    try {
        // Envia os dados para o servidor usando FETCH
        const resposta = await fetch("http://localhost:3000/contato", {
            method: "POST", // POST = estamos enviando dados
            headers: {
                "Content-type": "application/json" // Avisa que o formato é do tipo JSON
            },
            body: JSON.stringify(novaMensagem) // Converte o obejto para JSON
        });

        // Lê a resposta que o servidor enviou de volta
        const dados = await resposta.json();

        //Mostra a resposta para o usuário
        alert(dados.mensagem || dados.erro);

        // Limpa os campos do form após o envio 
        if (resposta.ok) {
            form.reset();
        }

    } catch (error) {
        // SE algo deu errado, retorna mensagem de erro
        console.error(error);
        alert("Erro ao conectar com o servidor!");
    }

})