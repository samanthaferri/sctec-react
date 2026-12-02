const inputTema = document.querySelector("#tema");
const formulario = document.querySelector("form");

const temaEscolhido = localStorage.getItem("preferencia-tema");
const listaCompras = JSON.parse(localStorage.getItem("lista-compras"));

if (temaEscolhido) {
  inputTema.value = temaEscolhido;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (inputTema.value) {
    localStorage.setItem("preferencia-tema", inputTema.value);
  }

  compras = [
    "pão",
    "presunto",
    "queijo",
  ];

  localStorage.setItem("lista-compras", JSON.stringify(compras));
});
