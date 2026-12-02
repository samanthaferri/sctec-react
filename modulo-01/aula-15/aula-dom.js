/* 
DOM (Document Object Model): é uma representação do seu HTML que o navegador cria na memória, em forma de árvore.

O HTML é o projeto original. O navegador utiliza esse projeto para construir uma representação da página na memória, chamada DOM. 
O JavaScript pode modificar essa representação durante a execução, alterando o que o usuário vê, sem modificar automaticamente o arquivo HTML salvo.
É através dele que o JavaScript consegue "enxergar" e modificar a página. 

É como a planta de uma casa:
● O pedreiro (navegador) constrói a casa (página) seguindo a planta (HTML)
● Mas a planta fica disponível para consulta e alteração
● Se você risca a planta e muda a posição de uma parede, a casa muda junto
● O JavaScript é o arquiteto que pega a planta e faz as modificações

<!-- defer = "espere o HTML carregar, depois execute o JS" -->
<script src="script.js" defer></script>

GET ELEMENT BY ID
O getElementById seleciona um único elemento pelo seu atributo `id`. É o método mais direto e simples — como chamar alguém pelo nome. 
É como um crachá de identidade:
● Cada pessoa em uma empresa tem um crachá com número único
● Se você pede "me traga o funcionário com crachá 42", vem exatamente aquela pessoa
● Não pode haver dois crachás iguais — assim como não pode haver dois `id` iguais no HTML

QUERY SELECTOR
O querySelector seleciona um único elemento usando qualquer seletor CSS. É mais flexível que
`getElementById` — você pode buscar por id, classe, tag, ou qualquer combinação. É como fazer uma
busca no Google com filtros:
● getElementById é buscar por CPF — só acha uma pessoa
● querySelector é buscar com qualquer critério: "a primeira pessoa de camisa azul", "o
primeiro item da lista", "o primeiro h1 da página".

● querySelector : me traga o primeiro aluno da sala
● querySelectorAll : me traga a lista com TODOS os alunos da sala

TEXT CONTENT
O textContent é uma propriedade que permite ler ou alterar o texto puro de um elemento HTML.
Ele trata tudo como texto simples — não interpreta tags HTML. É como um quadro branco com caneta:
● Você pode ler o que está escrito no quadro (ler o texto)
● Pode apagar e escrever algo novo (alterar o texto)
● Mas se você escrever <b>negrito</b>, vai aparecer literalmente isso — o quadro não "entende"
HTML

INNER HTML 
O innerHTML é parecido com o textContent, mas ele interpreta e renderiza tags HTML. Ou seja, se
você inserir <b>Olá</b>, o texto aparece em negrito na tela. É como uma impressora:
● O textContent é um quadro branco — mostra tudo como texto simples
● O innerHTML é uma impressora — ele entende as "instruções" HTML e formata o resultado
● Se você manda imprimir <b>Olá</b>, sai Olá em negrito no papel

 */
