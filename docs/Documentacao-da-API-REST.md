# Documentação da API REST

Adotaê — cadastro de animais para adoção.
Integrantes: Mario Albuquerque e Davi de Melo.
API: https://adotae-api-p1rw.onrender.com
Repositório: https://github.com/albqrmario-dev/adotae-api

## Dados e formato

Animal: nome, especie, porte, sexo, descricao, status, imagem e contato são strings; idade é um número em meses. imagem armazena uma URL, sem upload. Os campos do schema são opcionais.
POST e PUT usam Content-Type: application/json. As respostas de sucesso são JSON, exceto DELETE (204, sem corpo).
_id é o identificador gerado pelo MongoDB; __v é um metadado do Mongoose. Nas rotas, substitua :id pelo _id retornado no cadastro. Os IDs e dados abaixo são ilustrativos.
Nenhum endpoint utiliza parâmetros de consulta.

## GET /animais

URL: https://adotae-api-p1rw.onrender.com/animais
Finalidade: listar todos os animais.
Requisição: sem parâmetros de rota e sem corpo.
Resposta: HTTP 200, array de animais; retorna [] quando não há registros.

Exemplo de resposta:

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "nome": "Luna", "especie": "gato", "idade": 18,
    "porte": "pequeno", "sexo": "femea",
    "descricao": "Gata tranquila e sociável.", "status": "disponivel",
    "imagem": "https://example.com/luna.jpg", "contato": "adocao@example.com",
    "__v": 0
  }
]
```

## GET /animais/:id

URL: https://adotae-api-p1rw.onrender.com/animais/:id
Finalidade: consultar um animal.
Requisição: id obrigatório na rota (24 caracteres hexadecimais); sem corpo.
Resposta: HTTP 200, documento do animal; HTTP 404 se o ID válido não existir.
Exemplo de requisição: GET /animais/507f1f77bcf86cd799439011

Exemplo de resposta (200):

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Luna", "especie": "gato", "idade": 18,
  "porte": "pequeno", "sexo": "femea",
  "descricao": "Gata tranquila e sociável.", "status": "disponivel",
  "imagem": "https://example.com/luna.jpg", "contato": "adocao@example.com",
  "__v": 0
}
```

## POST /animais

URL: https://adotae-api-p1rw.onrender.com/animais
Finalidade: cadastrar um animal.
Requisição: sem parâmetros de rota; corpo JSON com os dados do animal.

Exemplo de corpo da requisição:

```json
{
  "nome": "Luna", "especie": "gato", "idade": 18,
  "porte": "pequeno", "sexo": "femea",
  "descricao": "Gata tranquila e sociável.", "status": "disponivel",
  "imagem": "https://example.com/luna.jpg", "contato": "adocao@example.com"
}
```

Resposta: HTTP 201, documento criado com _id e __v.

Exemplo de resposta (201):

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Luna", "especie": "gato", "idade": 18,
  "porte": "pequeno", "sexo": "femea",
  "descricao": "Gata tranquila e sociável.", "status": "disponivel",
  "imagem": "https://example.com/luna.jpg", "contato": "adocao@example.com",
  "__v": 0
}
```

## PUT /animais/:id

URL: https://adotae-api-p1rw.onrender.com/animais/:id
Finalidade: modificar os dados de um animal existente.
Requisição: id obrigatório na rota; corpo JSON com os campos a alterar. Os campos omitidos permanecem inalterados; para alterar todos, envie os nove atributos.
Exemplo de requisição: PUT /animais/507f1f77bcf86cd799439011

Exemplo de corpo da requisição:

```json
{"idade": 20, "status": "adotado"}
```

Resposta: HTTP 200, documento atualizado; HTTP 404 se o ID válido não existir.

Exemplo de resposta (200):

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Luna", "especie": "gato", "idade": 20,
  "porte": "pequeno", "sexo": "femea",
  "descricao": "Gata tranquila e sociável.", "status": "adotado",
  "imagem": "https://example.com/luna.jpg", "contato": "adocao@example.com",
  "__v": 0
}
```

## DELETE /animais/:id

URL: https://adotae-api-p1rw.onrender.com/animais/:id
Finalidade: excluir um animal existente.
Requisição: id obrigatório na rota; sem corpo.
Exemplo: DELETE /animais/507f1f77bcf86cd799439011
Resposta: HTTP 204, sem corpo; HTTP 404 se o ID válido não existir.

## Erros e observação

GET por ID, PUT e DELETE retornam HTTP 404 com este JSON quando o ID é válido e o registro não existe:

```json
{"mensagem": "Animal não encontrado"}
```

IDs malformados e idade não conversível em número retornam HTTP 500 em HTML. O primeiro acesso ao Render pode demorar após inatividade.
No PUT, foi utilizada a opção { new: true } para retornar o documento atualizado. Essa opção não aparece no exemplo da página 26 da Aula 05, mas atende ao retorno descrito na página 32.
