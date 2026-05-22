[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/cBYbF4Ed)
# Trabalho Prático - Semana 12

Nesta atividade, vamos trabalhar com uma API de mercado para montar uma interface de visualização de filmes. Para isso, vamos utilizar a [The Movie DB API](https://developer.themoviedb.org/docs/getting-started). A página resultante deve listar os resultados de uma requisição HTTP no formato de cards e deve incluir uma funcionalidade de pesquisa ou filtro. 

## Informações Gerais

- Nome: João Paulo Ferreira Rodrigues
- Matricula: 908448
Utilizei o endpoint /movie/popular para a listagem inicial de filmes populares e o endpoint /search/movie para a funcionalidade de busca por nome.

## Prints do trabalho

<<  COLOQUE A IMAGEM - LISTA DE CARDS COM FILMES - AQUI >>
![alt text](cards.jpg)

<<  COLOQUE A IMAGEM - RESULTADO DE UMA PESQUISA - AQUI >>
![alt text](pesquisa.jpg)

Requisição: o fetch busca os filmes na API de forma assíncrona com async/await. 
Tratamento: a resposta é convertida em JSON, pego o array results e trato possíveis erros com try/catch. 
Renderização: percorro a lista e monto um card no DOM para cada filme, exibindo poster, título, ano, nota e sinopse.
