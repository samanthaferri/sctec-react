/* 
localStorage: é como se fosse uma gaveta dentro do navegador, onde você consegue guardar informações usando JavaScript.

Por exemplo, imagine que você está criando um site e quer salvar o nome de uma pessoa para que, quando ela atualizar a página, o nome continue lá.

É para isso que serve o localStorage!

------
O setItem() serve para guardar uma informação nessa gavetinha.
O getItem() faz o contrário: ele serve para buscar uma informação que já foi guardada.
------

// 1. Guardar uma informação
localStorage.setItem("cor", "laranja");

// 2. Buscar a informação
const corSalva = localStorage.getItem("cor");

// 3. Mostrar no console
console.log(corSalva); // laranja

// 4. Apagar a informação
localStorage.removeItem("cor");

-----

F12 → Application (pode estar atrás do ») → Local Storage → o endereço da página
● Ali está a tabela: Key e Value, atualizada na hora
● Clicar na linha e apertar Delete apaga uma; o ícone limpa tudo
● É assim que se reproduz a primeira visita — e metade dos bugs de hoje só aparece nela 

-----

JSON
stringfy: transformar em string
parse: transformar a string em array/objeto
*/
