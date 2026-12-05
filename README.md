# Adotaê — API REST

Projeto acadêmico do IFPE para cadastro de animais para adoção, desenvolvido na disciplina Arquitetura de Software, ministrada pelo Prof. Rafael Ferreira.

API pública: https://adotae-api-p1rw.onrender.com
Listagem: https://adotae-api-p1rw.onrender.com/animais

Integrantes: Mario Albuquerque e Davi de Melo.

## Tecnologias

Node.js 24.x, TypeScript, Express, Mongoose, MongoDB, dotenv e tsx.

## Execução local

Com Node.js 24.x e acesso a um MongoDB, execute:

```bash
npm ci
cp .env.example .env
```

Configure no `.env`, sem versionar ou compartilhar credenciais:

| Variável | Finalidade |
| --- | --- |
| PORT | Porta HTTP local; por exemplo, 3000 |
| MONGODB_URI | Conexão privada do MongoDB, apontando para o banco adotae |

```bash
npm start
```

A API conecta ao banco antes de receber requisições. Base local: `http://localhost:3000`. Para desenvolvimento, use `npm run dev`; para verificar os tipos, `npm run verificar`.

## Endpoints

| Método | Caminho | Finalidade | Sucesso |
| --- | --- | --- | --- |
| GET | /animais | Listar animais | 200 |
| GET | /animais/:id | Consultar um animal | 200 |
| POST | /animais | Cadastrar um animal | 201 |
| PUT | /animais/:id | Atualizar um animal | 200 |
| DELETE | /animais/:id | Excluir um animal | 204, sem corpo |

POST e PUT recebem JSON com nome, especie, idade (em meses), porte, sexo, descricao, status, imagem e contato. Imagem é apenas uma URL textual. Registros inexistentes com ID válido retornam 404.

## Documentação e validação

- [Documentação da API REST — PDF](docs/Documentacao-da-API-REST.pdf)
- [Fonte da documentação](docs/Documentacao-da-API-REST.md)
- [Auditoria acadêmica e limitações](docs/auditoria-academica.md)
- [Evidências dos testes](docs/resultados-testes.json)
- [Coleção Postman](docs/adotae.postman_collection.json)

A validação compreendeu 16 cenários locais, 9 requisições com Atlas e 9 pela API pública. A persistência remota foi confirmada; apenas registros fictícios dos testes foram removidos.

Importe a coleção no Postman. A variável `base_url` usa a URL pública; para execução local, altere-a para o valor de `base_url_local`. Execute POST e copie o `_id` retornado para a variável `id` antes de consultar, atualizar ou excluir. A interface Postman não foi usada nas validações registradas.

A API não possui autenticação nem validações de domínio adicionais, conforme o escopo acadêmico. Determinadas entradas inválidas retornam 500 em HTML. O serviço Render Free pode demorar no primeiro acesso após um período de inatividade.
