// Função principal do sistema
function buscarCEP(event) {
    event.preventDefault(); // Impede o recarregamento da página

    // Captura o valor digitado no campo
    let cep = document.getElementById("input-cep").value;

    // Coloca uma mensagem de carregamento
    let resultado = document.getElementById("resultado");
    resultado.innerText = "Carregando...";
    
    // Faz a busca na API ViaCEP
    fetch("https://viacep.com.br/ws/" + cep + "/json/")
        .then(resposta => resposta.json())
        .then(dados => {
            // Verifica se o CEP existe
            if (dados.erro) {
                resultado.innerHTML = "<strong>CEP não encontrado.</strong>";
               
            }

            // Exibe as informações
            resultado.innerHTML = `
                <p><strong>Rua:</strong> ${dados.logradouro}</p>
                <p><strong>Bairro:</strong> ${dados.bairro}</p>
                <p><strong>Cidade:</strong> ${dados.localidade}</p>
                <p><strong>Estado:</strong> ${dados.uf}</p>
                <p><strong>DDD:</strong> ${dados.ddd}</p>
                <p><strong>CEP:</strong> ${dados.cep}</p>
            `;
        })
        //caso perca a conexão com a internet ou falha na API
        .catch(() => {
            document.getElementById("resultado").innerHTML="erro ao buscar cep"

        }
        )
}








