# FREAKY

Hub de filmes de terror com curadoria. Só o que presta.

Primeira fase: **layout e catálogo**. Site estático, sem build, sem dependências.
A ideia é virar app depois; por isso os dados ficam separados da interface.

## Como abrir

Abra o `index.html` no navegador. Funciona até direto do disco (`file://`).

Se preferir um servidor local:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## O que tem

- **Abertura**: o logo surge da névoa e se dissolve (só na primeira visita da sessão; clique para pular).
- **Banner**: apresentação do Freaky com humor negro, atalhos "Entrar no acervo" e "Me surpreenda" (filme aleatório) e três cartazes em destaque.
- **Abas fixas** com as categorias, destacando a que está na tela.
- **Categorias**: Lançamentos, Clássicos, Cult, Slasher, Mockumentary, Found footage, Zumbi e Terrir.
- **Por sensação**: Psicológico, Pesado, Esdrúxulo, Claustrofóbico, Folk horror e Fogo lento, cada uma com nome próprio e uma frase sobre o que ela faz com você.
- **Cards**: ao passar o mouse aparecem o Índice Freaky, ano, duração, a frase do filme e os medidores de medo, gore e tensão.
- **Ficha do filme** (`#filme-<id>`): sinopse, veredito do Freaky, medidor de estrago, trailer, notas (IMDb, Rotten Tomatoes, Metacritic, Letterboxd), ficha técnica e recomendações.
- **Busca**: ícone de lupa ou tecla `/`.
- **Névoa**: canvas animado no banner e na ficha; tudo surge desfocado ao rolar a página para baixo ou os carrosséis para o lado. Quem usa "reduzir movimento" no sistema vê tudo parado.

## Estrutura

```
index.html        estrutura da página
css/styles.css    visual (cores e fontes no topo, em :root)
js/data.js        categorias, sensações e os 53 filmes
js/art.js         cartazes gerados (enquanto não temos os oficiais)
js/fog.js         efeito de névoa
js/app.js         telas, navegação, busca e animações
```

## Adicionar ou editar filmes

Tudo em `js/data.js`. Copie um bloco de filme e preencha. Os campos estão
explicados no topo do arquivo. Para colocar um pôster ou trailer de verdade:

```js
poster: 'https://.../poster.jpg',     // imagem 2:3, substitui a arte gerada
backdrop: 'https://.../fundo.jpg',    // imagem larga, topo da ficha
trailer: 'ID_DO_YOUTUBE',             // toca o trailer embutido na ficha
```

Sem `trailer`, o botão abre a busca do trailer no YouTube.

## Observações

- **Cartazes**: são artes tipográficas geradas pelo próprio site (cores e um símbolo abstrato por filme). Pôsteres oficiais têm direitos autorais; o caminho certo é puxá-los de uma API licenciada como o TMDB.
- **Notas**: aproximadas e preenchidas à mão. O **Índice Freaky** é a média de todas, convertida para 0 a 100.

## Próximos passos

1. Integrar a API do TMDB (pôsteres, trailers, elenco) e a OMDb (notas atualizadas).
2. Player e streaming dos filmes.
3. Contas, lista "Quero ver" e histórico.
4. Empacotar como app (PWA primeiro; depois React Native ou Capacitor, reaproveitando `data.js`).
