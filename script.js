document.getElementById('buscar').addEventListener('click', function() {
    const cep = document.getElementById('cep').value;
    
    if (cep.length === 8 && !isNaN(cep)) {
        buscarEndereco(cep);
    } else {
        alert("Por favor, insira um CEP válido!");
    }
});

function buscarEndereco(cep) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                alert("CEP não encontrado!");
            } else {
                document.getElementById('logradouro').textContent = data.logradouro;
                document.getElementById('bairro').textContent = data.bairro;
                document.getElementById('cidade').textContent = data.localidade;
                document.getElementById('estado').textContent = data.uf;
                document.getElementById('cepResult').textContent = data.cep;

                // Exibe o resultado
                document.getElementById('resultado').style.display = 'block';
            }
        })
        .catch(error => {
            console.error("Erro na requisição:", error);
            alert("Ocorreu um erro. Tente novamente mais tarde.");
        });
}