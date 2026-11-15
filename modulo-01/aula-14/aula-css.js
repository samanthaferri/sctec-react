/* 
CSS
é a linguagem utilizada para estilizar e dar formato a elementos de uma página web
● Existem 3 formas de aplicar o CSS: inline, <style>, arquivo externo .css
● O uso do arquivo .css é preferido para separar responsabilidades (.html fica sendo para
marcação da página e .css para estilização 

SELETORES BÁSICOS
● tag - escolhe todos os elementos correspondentes à tag fornecida.
● id - escolhe elementos baseado no valor do atributo id. Deve existir apenas um elemento com o
mesmo id em um documento. -> #id
● class - escolhe elementos baseado no valor do atributo class -> .nomeClasse
● a > b (filhos) - seleciona elementos “b” que são filhos diretos do elemento “a”. Ex.: “ul > li” irá
corresponder a todo elemento <li> que estiver diretamente dentro de um elemento <ul>
especificado.
● a b (descendentes) - seleciona elementos “b” que são descendentes do elemento “a”, ou seja,
não necessariamente um filho direto. Ex.: “h1 span” irá corresponder a todo elemento <span> que
estiver dentro de um elemento <h1>.

PROPRIEDADES CSS
propriedades de cor e fundo: como color, background-color;
● propriedades de tamanho e layout: como width, height, margin, padding;
● propriedades de tipografia: como font-family, font-size, text-align;
● propriedades de posicionamento: como position, top, left;
● propriedades de animação e transição: como animation, transition;
● propriedades de efeitos visuais: como box-shadow, border-radius;
● propriedades de flexibilidade e grade: como display, flex, grid;

* -> estilização global

BOX MODEL: Cada elemento HTML é uma caixa.
● Content (Conteúdo): Conteúdo da “caixa”, ou seja: textos,
imagens.
● Padding (Preenchimento): Espaço em torno do conteúdo,
transparente.
● Border (Borda): Circunda o padding.
● Margin (Margem): Espaço em volta da borda,
transparente.
*/
