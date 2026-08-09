Coffee Quality Challenge

Projeto feito em Vue.js para avaliação de cafés.

Como executar


npm install
npm run dev


Estrutura

coffee-quality/
├── src/
│   ├── components/
│   │   ├── CoffeeCard.vue
│   │   ├── RatingForm.vue
│   │   ├── LeaderboardTable.vue
│   │   ├── RankingItem.vue
│   │   └── CoffeeFilter.vue
│   │
│   ├── views/
│   │   ├── Home.vue
│   │   ├── Avaliacoes.vue
│   │   └── Ranking.vue
│   │
│   ├── router/
│   │   └── index.js
│   │
│   ├── App.vue
│   ├── main.js
│   └── style.css
│
├── package.json
└── README.md
```

## Funcionalidades

- Cadastro inicial com 4 cafés.
- Página inicial.
- Página de cafés.
- Página de avaliação.
- Notas de 0 a 10.
- Cálculo automático da média.
- Mensagem "Excelente Café" para média maior ou igual a 8.
- Ranking.
- Destaque do campeão.
- Filtro simples de cafés.
- Avaliações salvas no localStorage.
