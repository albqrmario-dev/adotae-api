# Adotaê — API REST

Projeto acadêmico independente para cadastro de animais para adoção, baseado nas aulas do Prof. Rafael Ferreira. Não possui relacionamentos com outras entidades.

## Tecnologias

Node.js, TypeScript, Express, Mongoose, MongoDB, dotenv e tsx, com @types/node e @types/express conforme a Aula 05, página 22. Dependências reproduzem as faixas de versões do projeto de referência; package-lock.json registra as versões instaladas. Requisito: Node.js 24.x (declarado em engines).

## Instalação e configuração

```bash
npm ci
cp .env.example .env
```

Configure no `.env`:

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/adotae
```

É necessário um MongoDB em execução. A URI acima usa MongoDB local. Para usar Atlas conforme a aula, substitua MONGODB_URI pela conexão do seu banco, sem publicar suas credenciais. O MongoDB local foi usado para não criar recursos externos.

## Execução

```bash
npm start
```

A aplicação conecta ao banco antes de abrir a porta. `npm run dev` executa com tsx watch; `npm run verificar` verifica os tipos sem emitir arquivos.

## Endpoints

Base local: `http://localhost:3000`.

| Método | Caminho | Sucesso | Ausente |
| --- | --- | --- | --- |
| GET | /animais | 200, lista JSON | Lista vazia |
| GET | /animais/:id | 200, animal JSON | 404 |
| POST | /animais | 201, animal criado | Não se aplica |
| PUT | /animais/:id | 200, animal atualizado | 404 |
| DELETE | /animais/:id | 204, sem corpo | 404 |

POST e PUT recebem `Content-Type: application/json`. Envie os nove atributos em ambos. Idade é um número em meses; os demais são strings. Imagem contém apenas uma URL textual, sem upload. Contato dos exemplos é fictício: adocao@example.com.

O schema segue a aula: String e Number, sem required, enum ou limites. A interface descreve os nove atributos, mas não valida requisições em tempo de execução. Campos omitidos são aceitos; PUT altera os campos enviados e preserva os omitidos. Envie todos para uma atualização completa. `_id` e `__v` são metadados do Mongoose. Não há validação de URL, contato, valores de status, sinal ou integralidade da idade.

ID válido sem registro retorna 404 com `{"mensagem":"Animal não encontrado"}`. ID malformado e idade não conversível retornam 500 em HTML pelo Express; não há tratamento personalizado de erros. JSON malformado usa o tratamento padrão do Express.

## Testes e documentação

Consulte [Documentação da API REST](docs/Documentacao-da-API-REST.pdf), [fonte editável](docs/Documentacao-da-API-REST.md), [auditoria acadêmica](docs/auditoria-academica.md) e [resultados reais](docs/resultados-testes.json).

Importe `docs/adotae.postman_collection.json` no Postman. Execute primeiro POST e copie o `_id` retornado para a variável `id` da coleção; depois execute consultas, PUT e DELETE. Após excluir, repita GET, PUT e DELETE para verificar 404.

A auditoria executou 16 requisições HTTP contra servidor e MongoDB reais, em banco exclusivo e porta 3107, preservando os bancos preexistentes. A instalação limpa com npm ci, a inicialização sem .env por variáveis de ambiente e a verificação TypeScript passaram. O cliente utilizado foi a biblioteca padrão HTTP do Python, pois Postman/Insomnia/Thunder Client não estavam instalados. A coleção Postman foi preparada, mas não executada no Postman. Os testes cobriram CRUD, persistência, registros inexistentes, ID malformado e conversão numérica inválida. A coleção usa apenas contato fictício.

## GitHub e Render

Repositório Git inicializado localmente, sem commit, remoto, push ou deploy. `.env` e node_modules estão ignorados; `.env.example` não contém segredos.

Após autorização para publicar: crie o repositório no GitHub e configure um Web Service Node no Render, conforme Aula 05, páginas 40–48. Build: `npm ci` (ou `npm install`, como no slide). Start: `npm start`, equivalente a `node --import tsx src/server.ts`. Configure MONGODB_URI nas variáveis do serviço; o servidor lê PORT fornecida pelo ambiente. Um MongoDB acessível ao Render será necessário: o endereço local do exemplo não é acessível pela hospedagem.

URL pública: pendente de publicação autorizada. Após publicar, atualize a base no documento editável e gere novamente o PDF.
