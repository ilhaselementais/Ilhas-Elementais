# Ilhas Elementais - Jogo de Tabuleiro Cooperativo

Um jogo de tabuleiro cooperativo para 1-4 jogadores onde os heróis devem explorar quatro ilhas elementais corrompidas, enfrentar inimigos formidáveis e coletar os fragmentos de um artefato lendário para salvar o reino.

## 🎮 Sobre o Jogo

**Ilhas Elementais** é um jogo cooperativo estratégico que combina elementos de RPG com mecânicas de tabuleiro modernas. Os jogadores trabalham juntos para derrotar os quatro chefes das ilhas elementais e restaurar a paz no mundo.

### Características Principais

- **Cooperativo**: Todos os jogadores vencem ou perdem juntos
- **Estratégico**: Combate tático baseado em hexágonos
- **Progressivo**: Heróis evoluem ao longo da aventura
- **Temático**: Quatro ilhas elementais únicas para explorar

## 🌟 Conteúdo do Repositório

### Documentação
- **docs/gdd_ilhas_elementais.md**: Game Design Document completo
- **docs/livro_regras.md**: Livro de regras detalhado
- **docs/personagens_classes.md**: Classes de heróis e habilidades
- **docs/design_cartas.md**: Especificações de design das cartas
- **docs/fichas_personagem.md**: Fichas de personagem para todas as classes
- **docs/lista_teste_ilha_1.md**: Requisitos para sessão de teste

### Cartas do Jogo
- **docs/cards/**: Todas as cartas organizadas por categoria
  - Cartas de Magia (Comuns, Raras, Épicas)
  - Cartas de Buff e Debuff
  - Cartas de Invocação
  - Cartas de Inimigos (Terra, Fogo, Água, Ar)
  - Mini-chefes e Chefes
  - Chefe Final

### Site Interativo
- **static_site/**: Site estático com todas as informações do jogo
  - Interface completa com navegação por abas
  - Visualização de todas as cartas com filtros funcionais
  - Regras completas e informações dos personagens
  - Design responsivo e moderno

## 🎯 Como Jogar

### Objetivo
Derrotar os quatro chefes das ilhas elementais e coletar os fragmentos do artefato para salvar o reino.

### Preparação
1. Escolha uma classe de herói (Guerreiro, Mago, Arqueiro, ou Bruxo)
2. Distribua as cartas iniciais
3. Posicione os heróis no mapa da primeira ilha

### Gameplay
- **Turnos dos Jogadores**: Mover, atacar, usar cartas e interagir
- **Turnos dos Inimigos**: IA controlada com comportamentos únicos
- **Progressão**: Evolua seus heróis entre as ilhas

## 🏝️ As Quatro Ilhas

### 🌍 Ilha da Terra
- **Tema**: Montanhas rochosas e cavernas profundas
- **Inimigos**: Golems, escavadores e criaturas de pedra
- **Chefe**: Ancião da Montanha

### 🔥 Ilha do Fogo
- **Tema**: Vulcões ativos e campos de lava
- **Inimigos**: Salamandras e elementais de fogo
- **Chefe**: Senhor do Vulcão

### 💧 Ilha da Água
- **Tema**: Oceanos tempestuosos e recifes de coral
- **Inimigos**: Elementais aquáticos e criaturas marinhas
- **Chefe**: Leviatã das Profundezas

### 💨 Ilha do Ar
- **Tema**: Picos flutuantes e tempestades eternas
- **Inimigos**: Harpias e elementais do vento
- **Chefe**: Senhor das Tempestades

## 👥 Classes de Heróis

### ⚔️ Guerreiro
- **Especialidade**: Combate corpo a corpo e defesa
- **Vida**: 12 | **Energia**: 4 | **Dano**: 3 | **Defesa**: 2

### 🔮 Mago
- **Especialidade**: Magias elementais poderosas
- **Vida**: 8 | **Energia**: 8 | **Dano**: 1 | **Defesa**: 0

### 🏹 Arqueiro
- **Especialidade**: Combate à distância
- **Vida**: 10 | **Energia**: 6 | **Dano**: 2/3 | **Defesa**: 1

### 🌙 Bruxo
- **Especialidade**: Energias sombrias e manipulação
- **Vida**: 9 | **Energia**: 7 | **Dano**: 2 | **Defesa**: 1

## 🃏 Sistema de Cartas

O jogo inclui mais de 100 cartas únicas:

- **Magias**: 30+ cartas de magia (comuns, raras, épicas)
- **Buffs**: Melhorias temporárias para heróis
- **Debuffs**: Enfraquecimentos para inimigos
- **Invocações**: Criaturas aliadas
- **Inimigos**: Diversos tipos de adversários

## 🌐 Site Interativo

Acesse o site do jogo para:
- Visualizar todas as cartas com filtros por categoria
- Consultar as regras completas
- Ver detalhes das classes de heróis
- Navegar pela documentação completa

## 📁 Estrutura do Projeto

```
ilhas-elementais/
├── docs/                    # Documentação completa
│   ├── cards/              # Cartas organizadas por tipo
│   ├── gdd_ilhas_elementais.md
│   ├── livro_regras.md
│   └── ...
├── static_site/            # Site interativo
│   ├── index.html
│   ├── cards-data.js
│   └── ...
├── README.md
└── .gitignore
```

## 🚀 Como Executar o Site

1. Clone o repositório
2. Navegue até a pasta `static_site/`
3. Abra o arquivo `index.html` em um navegador web
4. Explore todas as funcionalidades do jogo!

## 📝 Licença

Este projeto é um jogo de tabuleiro original criado para fins educacionais e de entretenimento.

---

**Desenvolvido com ❤️ para a comunidade de jogos de tabuleiro**
