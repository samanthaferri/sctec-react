const formulario = document.querySelector("#form");
const inputCep = document.querySelector("#cep");
const divResultado = document.querySelector("#resultado");

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const valorCep = inputCep.value.trim();
  const dadosCep = await buscaCep(valorCep);
  exibeEndereco(dadosCep);
});

async function buscaCep(cep) {
  const url = `https://viacep.com.br/ws/${cep}/json/`;

  const response = await fetch(url);
  const data = await response.json();

  console.log(response);
  console.log(data);
  return data;
}

function exibeEndereco(dadosEndereco) {
  if (dadosEndereco.erro) {
    divResultado.innerHTML = `
    <p> CEP não encontrado </p>
    `;
  } else {
    divResultado.innerHTML = `
    <p> CEP: ${dadosEndereco.cep} </p>
    <p> Logradouro: ${dadosEndereco.logradouro} </p>
    <p> Bairro: ${dadosEndereco.bairro} </p>
    <p> Cidade: ${dadosEndereco.localidade} </p>
    <p> UF: ${dadosEndereco.uf} </p>
    `;
  }
}
