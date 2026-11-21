Documentação da API REST
Adotaê — Projeto acadêmico

Base local: http://localhost:3000
URL pública: pendente de publicação autorizada no Render.
Após publicar, substituir a base local pela URL real.

Formato: JSON; POST e PUT usam Content-Type: application/json.
Identificador: _id do MongoDB, string hexadecimal de 24 caracteres.
Sem filtros, paginação, autenticação ou relacionamentos.

Animal
nome: string; especie: string; idade: número em meses;
porte: string; sexo: string; descricao: string; status: string;
imagem: string com URL textual; contato: string.
Contato fictício dos exemplos: adocao@example.com.
_id e __v são metadados gerados pelo Mongoose.

O schema usa String e Number, como na aula. Campos opcionais;
sem enum, required, validação de URL ou regras para idade.
PUT preserva campos omitidos. Envie os nove atributos para
atualizar o registro completo.

Exemplos das páginas seguintes obtidos nos testes locais reais.
IDs dependem de cada execução. Não é necessário recriar o ID.
Auditoria: 16 requisições HTTP com MongoDB local real.
Execução isolada em porta 3107; URLs abaixo são exemplos
para a porta padrão 3000. Nenhum banco preexistente alterado.
Ver também resultados-testes.json e auditoria-academica.md.


---

GET /animais

Método HTTP: GET
URL: http://localhost:3000/animais
Finalidade: Listar todos os animais.
Parâmetros: Nenhum. Sem corpo e sem parâmetros de consulta.

Corpo da requisição:
Não se aplica.

Código de status HTTP: 200
Dados retornados / exemplo de resposta:
[
  {
    "_id": "6b01dde06b5db476e4e91685",
    "nome": "Luna",
    "especie": "cachorro",
    "idade": 18,
    "porte": "medio",
    "sexo": "femea",
    "descricao": "Animal fictício para testes acadêmicos.",
    "status": "disponivel",
    "imagem": "https://example.com/luna.jpg",
    "contato": "adocao@example.com",
    "__v": 0
  }
]

Sem registros: 200 com [].

---

GET /animais/6b01dde06b5db476e4e91685

Método HTTP: GET
URL: http://localhost:3000/animais/6b01dde06b5db476e4e91685
Finalidade: Consultar um animal pelo identificador.
Parâmetros: id na rota, obrigatório. Sem corpo.

Parâmetros de consulta: não se aplicam.

Corpo da requisição:
Não se aplica.

Código de status HTTP: 200
Dados retornados / exemplo de resposta:
{
  "_id": "6b01dde06b5db476e4e91685",
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 18,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para testes acadêmicos.",
  "status": "disponivel",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com",
  "__v": 0
}

Registro inexistente (id válido): 404
{"mensagem": "Animal não encontrado"}

---

POST /animais

Método HTTP: POST
URL: http://localhost:3000/animais
Finalidade: Cadastrar um animal.
Parâmetros: Sem parâmetros de rota. Corpo JSON de Animal.

Parâmetros de consulta: não se aplicam.

Corpo da requisição:
{
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 18,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para testes acadêmicos.",
  "status": "disponivel",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com"
}

Código de status HTTP: 201
Dados retornados / exemplo de resposta:
{
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 18,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para testes acadêmicos.",
  "status": "disponivel",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com",
  "_id": "6b01dde06b5db476e4e91685",
  "__v": 0
}

---

PUT /animais/6b01dde06b5db476e4e91685

Método HTTP: PUT
URL: http://localhost:3000/animais/6b01dde06b5db476e4e91685
Finalidade: Atualizar os atributos de um animal existente.
Parâmetros: id na rota, obrigatório. Corpo JSON de Animal.

Parâmetros de consulta: não se aplicam.

Corpo da requisição:
{
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 20,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para testes acadêmicos.",
  "status": "adotado",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com"
}

Código de status HTTP: 200
Dados retornados / exemplo de resposta:
{
  "_id": "6b01dde06b5db476e4e91685",
  "nome": "Luna",
  "especie": "cachorro",
  "idade": 20,
  "porte": "medio",
  "sexo": "femea",
  "descricao": "Animal fictício para testes acadêmicos.",
  "status": "adotado",
  "imagem": "https://example.com/luna.jpg",
  "contato": "adocao@example.com",
  "__v": 0
}

Registro inexistente (id válido): 404
{"mensagem": "Animal não encontrado"}

---

DELETE /animais/6b01dde06b5db476e4e91685

Método HTTP: DELETE
URL: http://localhost:3000/animais/6b01dde06b5db476e4e91685
Finalidade: Excluir um animal existente.
Parâmetros: id na rota, obrigatório. Sem corpo.

Parâmetros de consulta: não se aplicam.

Corpo da requisição:
Não se aplica.

Código de status HTTP: 204
Dados retornados / exemplo de resposta:
Sem corpo. Não há JSON em uma resposta 204.

Registro inexistente (id válido): 404
{"mensagem": "Animal não encontrado"}

---

Erros e verificação

GET, PUT e DELETE com ID válido sem registro:
HTTP 404, application/json
{"mensagem": "Animal não encontrado"}

GET, PUT e DELETE com ID malformado: HTTP 500, text/html.
POST com idade "idade-invalida": HTTP 500, text/html.
Não há JSON personalizado nesses erros. O Express fornece
HTML padrão com texto nativo em inglês. Em produção, o corpo
é genérico e não exibe a pilha de execução.

Validação do schema segue a aula: String e Number opcionais.
Sem required, enum, validação de URL ou limites para idade.
Não foram acrescentados tratamentos não ensinados.
Recomendação futura, não implementada: estudar tratamento
de erros para responder 400 em JSON nessas situações.

16 testes executados com MongoDB local real, banco exclusivo
registrado em resultados-testes.json e porta 3107.
CRUD: 200, 201 e 204, corpos verificados.
Atualização recuperada posteriormente: persistência confirmada.
GET após exclusão e GET/PUT/DELETE de ID ausente: 404.
GET/PUT/DELETE malformados e idade incompatível: 500/HTML.
Listagem final e consulta direta no MongoDB: 0 documentos.
Contagens das coleções preexistentes preservadas.

Instalação limpa npm ci e npm run verificar: aprovadas.
Inicialização com PORT e MONGODB_URI externos: aprovada.
Cliente HTTP Python padrão; corpos da coleção Postman usados.
Interface Postman não executada. Nenhum framework adicionado.
Nenhum push, commit, deploy ou recurso externo criado.
URL pública será inserida após publicação autorizada.
