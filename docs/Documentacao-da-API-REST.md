# Documentação da API REST

Instituto Federal de Pernambuco — IFPE
Projeto Adotaê
Disciplina: Arquitetura de Software
Professor: Rafael Ferreira
Integrantes: Mario Albuquerque e Davi de Melo.

### Finalidade

A API REST do Adotaê permite cadastrar, consultar, atualizar e excluir animais para adoção. A entidade Animal não possui relacionamentos com outras entidades.

### Acesso público

https://adotae-api-p1rw.onrender.com
Repositório: https://github.com/albqrmario-dev/adotae-api

### Entidade Animal

| Atributo | Tipo e significado |
| --- | --- |
| nome | String — nome do animal |
| especie | String — espécie |
| idade | Number — idade em meses |
| porte | String — porte |
| sexo | String — sexo |
| descricao | String — descrição |
| status | String — situação da adoção |
| imagem | String — URL textual; sem upload |
| contato | String — contato para adoção |

POST e PUT recebem Content-Type: application/json. _id e __v são metadados do Mongoose. Os exemplos são ilustrativos e usam um único identificador fictício. Em testes, utilize o _id retornado pelo POST; o ID do exemplo não identifica um registro disponível no serviço.

## GET /animais

Método HTTP: GET
URL: https://adotae-api-p1rw.onrender.com/animais
Finalidade: Listar todos os animais cadastrados.

### Parâmetros

Rota: nenhum.
Consulta: nenhum; não há filtros ou paginação.

### Requisição

Sem corpo de requisição.

### Resposta

HTTP 200 — lista de animais; sem registros, retorna [].
Dados retornados: array de documentos Animal.

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "nome": "Luna",
    "especie": "cachorro",
    "idade": 18,
    "porte": "medio",
    "sexo": "femea",
    "descricao": "Animal fictício para exemplo acadêmico.",
    "status": "disponivel",
    "imagem": "https://example.com/luna.jpg",
    "contato": "adocao@example.com",
    "__v": 0
  }
]
```

## GET /animais/:id

Método HTTP: GET
URL: https://adotae-api-p1rw.onrender.com/animais/:id
Finalidade: Consultar um animal pelo identificador.

### Parâmetros

Rota: id, obrigatório; identificador hexadecimal de 24 caracteres.
Exemplo de id: 507f1f77bcf86cd799439011
Consulta: nenhum; não há filtros ou paginação.

### Requisição

Sem corpo de requisição.

### Resposta

HTTP 200 — animal encontrado.
Dados retornados: documento Animal, incluindo _id e __v.

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 18,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para exemplo acadêmico.",
  "status": "disponivel",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com",
  "__v": 0
}
```

Registro inexistente com id válido: HTTP 404, application/json.

```json
{
  "mensagem": "Animal não encontrado"
}
```

## POST /animais

Método HTTP: POST
URL: https://adotae-api-p1rw.onrender.com/animais
Finalidade: Cadastrar um animal.

### Parâmetros

Rota: nenhum.
Consulta: nenhum; não há filtros ou paginação.

### Requisição

Corpo JSON com os atributos do animal:

```json
{
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 18,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para exemplo acadêmico.",
  "status": "disponivel",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com"
}
```

### Resposta

HTTP 201 — animal criado.
Dados retornados: documento Animal, incluindo _id e __v.

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 18,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para exemplo acadêmico.",
  "status": "disponivel",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com",
  "__v": 0
}
```

## PUT /animais/:id

Método HTTP: PUT
URL: https://adotae-api-p1rw.onrender.com/animais/:id
Finalidade: Atualizar os atributos de um animal existente.

### Parâmetros

Rota: id, obrigatório; identificador hexadecimal de 24 caracteres.
Exemplo de id: 507f1f77bcf86cd799439011
Consulta: nenhum; não há filtros ou paginação.

### Requisição

Corpo JSON com os atributos do animal:

```json
{
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 20,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para exemplo acadêmico.",
  "status": "adotado",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com"
}
```

### Resposta

HTTP 200 — animal atualizado.
Dados retornados: documento Animal, incluindo _id e __v.

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 20,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para exemplo acadêmico.",
  "status": "adotado",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com",
  "__v": 0
}
```

Registro inexistente com id válido: HTTP 404, application/json.

```json
{
  "mensagem": "Animal não encontrado"
}
```

Campos omitidos permanecem inalterados. Envie os nove atributos para atualizar o cadastro completo.

## DELETE /animais/:id

Método HTTP: DELETE
URL: https://adotae-api-p1rw.onrender.com/animais/:id
Finalidade: Excluir um animal existente.

### Parâmetros

Rota: id, obrigatório; identificador hexadecimal de 24 caracteres.
Exemplo de id: 507f1f77bcf86cd799439011
Consulta: nenhum; não há filtros ou paginação.

### Requisição

Sem corpo de requisição.

### Resposta

HTTP 204 — exclusão confirmada. Corpo vazio, sem JSON.

Registro inexistente com id válido: HTTP 404, application/json.

```json
{
  "mensagem": "Animal não encontrado"
}
```

## Validação e limitações

### Evidências de funcionamento

| Etapa | Verificações realizadas |
| --- | --- |
| Auditoria local | 16 cenários; MongoDB real e banco isolado |
| MongoDB Atlas | 9 requisições; persistência remota confirmada |
| Render público | 9 requisições pela URL pública; CRUD confirmado |

Nos testes com Atlas e Render, cadastro e atualização foram conferidos diretamente na coleção animals. Apenas os registros fictícios criados nos testes foram removidos. Os dados preexistentes foram preservados e conferidos por hashes. Detalhes em resultados-testes.json.

### Limitações do escopo acadêmico

Não há autenticação, relacionamentos, upload, filtros ou paginação. O schema utiliza String e Number, com atributos opcionais, sem validações adicionais de domínio. Não há regras de obrigatoriedade, valores permitidos ou limites para idade.

ID malformado em GET, PUT ou DELETE e idade não conversível em POST retornam HTTP 500 em HTML, sem JSON personalizado. Esse comportamento foi verificado na auditoria local. Mensagens próprias da API estão em português; erros nativos podem conter texto em inglês.

A opção { new: true } no PUT não aparece na página 26 da Aula 05; retorna o documento atualizado, conforme descrito na página 32. Não há comprovação de aprovação específica do professor. O aviso de depreciação observado na homologação está registrado na auditoria.

O Render Free pode suspender a instância após um período sem requisições. O primeiro acesso posterior pode demorar enquanto o serviço é iniciado.

### Implementação validada

Branch: main
Commit da implementação publicada:
6d1a3624c74d5803714829b3579725b7f086e27f
As evidências históricas são mantidas nos documentos do projeto. A coleção Postman permite alternar entre a URL pública e a execução local.
