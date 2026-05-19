Pokémon Battle API
Descrição

A Pokémon Battle API é uma aplicação backend desenvolvida em Node.js com TypeScript utilizando o framework Express.
O projeto foi adaptado de uma base temática de futebol/Champions League para um universo mais criativo inspirado em Pokémon, trazendo criaturas, tipos elementais e estatísticas em formato de API REST.

O objetivo principal é demonstrar conceitos de desenvolvimento backend, como:

criação de rotas HTTP;
manipulação de dados em memória;
busca dinâmica por parâmetros;
atualização e remoção de registros;
organização de estrutura para APIs modernas.
Funcionalidades
Listar todos os Pokémons cadastrados
Buscar Pokémon por ID
Cadastrar novos Pokémons
Atualizar estatísticas
Remover Pokémons
Listar tipos elementais
Tecnologias Utilizadas
Node.js
TypeScript
Express
CORS
TSX
Tsup
Endpoints
GET /api/players

Retorna todos os Pokémons cadastrados.

GET /api/players/:id

Retorna um Pokémon específico com base no ID informado.

Exemplo:

/api/players/1

POST /api/players

Adiciona um novo Pokémon ao sistema.

PATCH /api/players/:id

Atualiza as estatísticas de um Pokémon.

DELETE /api/players/:id

Remove um Pokémon do sistema.

GET /api/clubs

Retorna todos os tipos elementais disponíveis.

Melhorias Realizadas

Durante o desenvolvimento, foram feitas as seguintes melhorias:

alteração completa do tema original para Pokémon;
adaptação dos dados para personagens e tipos elementais;
reorganização das estatísticas para batalhas;
personalização da API para um universo criativo;
manutenção da estrutura REST com compatibilidade total.
Como Executar
npm install
npm run start:dev
Teste da API

Acesse no navegador:

http://localhost:3333/api/players
Estrutura Temática

Na adaptação:

Players representam os Pokémons
Clubs representam os tipos elementais
Statistics representam atributos de batalha
Autor

Projeto acadêmico adaptado e customizado para fins de aprendizado e prática em desenvolvimento backend.
