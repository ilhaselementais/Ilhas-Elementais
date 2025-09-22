# Design de Cartas: Ilhas Elementais

Este documento detalha o design das cartas para o jogo Ilhas Elementais, abrangendo Magias, Buffs, Debuffs, Invocação e Inimigos. O objetivo é criar um banco de dados detalhado que sirva como base para a produção das artes e para o balanceamento do jogo.

## 1. Categorização e Quantidade de Cartas

Para garantir a rejogabilidade e a variedade estratégica, o jogo contará com um número específico de cartas para cada categoria. A quantidade e a raridade das cartas foram definidas para proporcionar uma experiência de jogo equilibrada e desafiadora.

### 1.1. Baralho de Magias

O Baralho de Magias é o principal recurso ofensivo e de suporte para as classes de Mago, Arqueiro e Bruxo. As magias são divididas por raridade, influenciando sua frequência e poder.

| Raridade | Quantidade Sugerida | Descrição |
| :------- | :------------------ | :-------- |
| Comum    | 30                  | Magias básicas, de baixo custo e efeito direto. Formam a espinha dorsal do baralho inicial dos jogadores. |
| Rara     | 20                  | Magias com efeitos mais complexos ou poderosos, custo moderado. Oferecem opções táticas mais avançadas. |
| Épica    | 10                  | Magias de alto impacto, com custos elevados e efeitos que podem mudar o rumo da batalha. São recompensas valiosas por progredir no jogo. |

**Total de Cartas de Magia:** 60

### 1.2. Cartas de Buffs e Debuffs

Estas cartas são cruciais para o controle do campo de batalha, fortalecendo aliados ou enfraquecendo inimigos. A distribuição visa um equilíbrio entre opções ofensivas e defensivas.

| Tipo    | Quantidade Sugerida | Descrição |
| :------ | :------------------ | :-------- |
| Buffs   | 15                  | Efeitos positivos temporários para heróis (ex: aumento de dano, defesa, movimento, cura). |
| Debuffs | 15                  | Efeitos negativos temporários para inimigos (ex: veneno, lentidão, atordoamento, redução de defesa). |

**Total de Cartas de Buffs e Debuffs:** 30

### 1.3. Cartas de Invocação

Cartas de uso único que representam um recurso poderoso para momentos críticos, permitindo aos jogadores invocar aliados ou efeitos significativos.

| Tipo      | Quantidade Sugerida | Descrição |
| :-------- | :------------------ | :-------- |
| Invocação | 8                   | Criaturas, espíritos ou eventos de alto impacto que podem virar o jogo. São consumidas após o uso. |

**Total de Cartas de Invocação:** 8

### 1.4. Baralho de Inimigos

O Baralho de Inimigos define os adversários que os heróis enfrentarão em cada ilha. A variedade de inimigos é essencial para manter o desafio e a estratégia.

| Tipo de Inimigo | Quantidade Sugerida | Descrição |
| :-------------- | :------------------ | :-------- |
| Comuns por Ilha | 10 por ilha (40 total) | Inimigos básicos que compõem a maioria dos encontros. Cada ilha terá 10 tipos diferentes de inimigos comuns. |
| Mini-Chefes     | 4 (1 por ilha)      | Inimigos mais fortes que os comuns, mas menos poderosos que os Chefes. Podem aparecer em áreas específicas ou como surpresas. |
| Chefes (Bosses) | 4 (1 por ilha)      | Inimigos únicos e poderosos que guardam cada ilha. Possuem mecânicas especiais e são o objetivo principal de cada ilha. |
| Chefe Final     | 1                   | O inimigo supremo, enfrentado no modo extra após a campanha principal. |

**Total de Cartas de Inimigos:** 49

**Total Geral de Cartas (Estimativa):** 60 (Magias) + 30 (Buffs/Debuffs) + 8 (Invocação) + 49 (Inimigos) = **147 Cartas**

Esta categorização e quantificação servem como um ponto de partida. O número exato de cartas pode ser ajustado durante as fases de balanceamento e playtesting para otimizar a experiência de jogo.





## 2. Detalhamento de Efeitos e Balanceamento das Cartas

Esta seção descreve os efeitos propostos para cada tipo de carta, com considerações iniciais de balanceamento. O balanceamento final será refinado durante as fases de prototipagem e playtesting.

### 2.1. Baralho de Magias

As magias são o principal meio de ataque e suporte para as classes de Mago, Arqueiro e Bruxo. Elas consomem Energia (EP) e possuem efeitos variados. O balanceamento das magias considera seu custo de EP, dano/efeito e raridade.

#### 2.1.1. Magias Comuns (Exemplos)

*   **Seta de Fogo (Mago/Arqueiro):**
    *   **Custo:** 1 EP
    *   **Efeito:** Causa 3 de dano mágico a um único alvo. Simples e eficaz para dano básico.
    *   **Balanceamento:** Baixo custo para dano consistente. Essencial para o início do jogo.

*   **Cura Leve (Mago/Bruxo):**
    *   **Custo:** 2 EP
    *   **Efeito:** Restaura 4 de Vida para um aliado. 
    *   **Balanceamento:** Custo moderado para uma cura que pode ser vital em momentos de necessidade. Não é excessivamente poderosa para evitar que o jogo se torne muito fácil.

*   **Escudo de Pedra (Guerreiro/Mago):**
    *   **Custo:** 1 EP
    *   **Efeito:** Concede +2 de Defesa a um aliado por 1 turno. 
    *   **Balanceamento:** Custo baixo para um buff defensivo temporário. Útil para proteger aliados em perigo.

#### 2.1.2. Magias Raras (Exemplos)

*   **Bola de Fogo (Mago):**
    *   **Custo:** 3 EP
    *   **Efeito:** Causa 5 de dano mágico a todos os inimigos em uma área de 3x3 hexágonos. 
    *   **Balanceamento:** Alto custo, mas com grande potencial de dano em área. Requer posicionamento estratégico.

*   **Flecha Congelante (Arqueiro):**
    *   **Custo:** 2 EP
    *   **Efeito:** Causa 3 de dano à distância a um único alvo e o deixa **Congelado** por 1 turno. 
    *   **Balanceamento:** Custo moderado para dano e controle de multidão. A imobilização é um efeito poderoso.

*   **Drenagem de Alma (Bruxo):**
    *   **Custo:** 3 EP
    *   **Efeito:** Causa 4 de dano mágico a um único alvo e o Bruxo recupera 2 de Vida. 
    *   **Balanceamento:** Custo alto, mas oferece dano e sustentabilidade. Bom para manter o Bruxo na luta.

#### 2.1.3. Magias Épicas (Exemplos)

*   **Meteoro (Mago):**
    *   **Custo:** 5 EP
    *   **Efeito:** Causa 8 de dano mágico a todos os inimigos em uma área de 5x5 hexágonos. 
    *   **Balanceamento:** Custo muito alto para um dano massivo em área. Carta de virada de jogo, ideal para limpar grandes grupos de inimigos ou causar dano significativo a chefes.

*   **Ressurreição (Mago/Bruxo):**
    *   **Custo:** 6 EP
    *   **Efeito:** Revive um aliado nocauteado com metade de sua Vida máxima. 
    *   **Balanceamento:** Custo extremamente alto para um efeito que pode salvar a partida. Deve ser usada com sabedoria.

*   **Bênção do Ancião (Qualquer Classe):**
    *   **Custo:** 4 EP
    *   **Efeito:** Todos os aliados recuperam 3 de Vida e recebem +1 de Dano por 2 turnos. 
    *   **Balanceamento:** Custo alto para um buff de grupo poderoso. Ótima para momentos de pressão ou para preparar um ataque coordenado.





### 2.2. Cartas de Buffs e Debuffs

Estas cartas são essenciais para manipular o campo de batalha, concedendo vantagens aos heróis ou impondo desvantagens aos inimigos. Seu balanceamento considera a duração do efeito e seu impacto estratégico.

#### 2.2.1. Cartas de Buffs (Exemplos)

*   **Vigor do Guerreiro:**
    *   **Custo:** 1 EP
    *   **Efeito:** Um aliado recebe +1 de Dano e +1 de Defesa por 2 turnos.
    *   **Balanceamento:** Buff versátil e de baixo custo, útil para fortalecer qualquer membro da equipe em combate.

*   **Agilidade Arcana:**
    *   **Custo:** 1 EP
    *   **Efeito:** Um aliado pode mover-se 1 hexágono adicional por 2 turnos.
    *   **Balanceamento:** Permite maior mobilidade tática, ideal para reposicionamento ou para alcançar objetivos rapidamente.

*   **Benção da Natureza:**
    *   **Custo:** 2 EP
    *   **Efeito:** Um aliado recupera 2 de Vida no início de cada um dos seus próximos 2 turnos.
    *   **Balanceamento:** Cura gradual que pode ser aplicada preventivamente ou para sustentar um aliado em combate prolongado.

#### 2.2.2. Cartas de Debuffs (Exemplos)

*   **Maldição da Fraqueza:**
    *   **Custo:** 1 EP
    *   **Efeito:** Um inimigo sofre -1 de Dano e -1 de Defesa por 2 turnos.
    *   **Balanceamento:** Debuff de baixo custo que enfraquece o inimigo, tornando-o mais fácil de ser derrotado e reduzindo o dano recebido pelos heróis.

*   **Raízes Enredantes:**
    *   **Custo:** 1 EP
    *   **Efeito:** Um inimigo fica **Enraizado** por 1 turno (não pode mover-se).
    *   **Balanceamento:** Ótimo para controlar inimigos de alto dano ou para impedir que se aproximem de aliados vulneráveis.

*   **Névoa Tóxica:**
    *   **Custo:** 2 EP
    *   **Efeito:** Todos os inimigos em uma área de 3x3 hexágonos ficam **Envenenados** por 2 turnos (sofrem 1 de dano no início de cada turno).
    *   **Balanceamento:** Debuff em área que causa dano contínuo, eficaz contra grupos de inimigos e para desgastar chefes.





### 2.3. Cartas de Invocação

As Cartas de Invocação são recursos de uso único que podem mudar drasticamente o rumo de uma batalha. Seu poder é proporcional à sua raridade e ao fato de serem consumidas após o uso.

#### 2.3.1. Cartas de Invocação (Exemplos)

*   **Guardião da Floresta:**
    *   **Custo:** 3 EP
    *   **Efeito:** Invoca um Guardião da Floresta (Vida: 8, Dano: 3, Defesa: 1) em um hexágono adjacente ao invocador. O Guardião age imediatamente após o invocador e permanece no campo de batalha até ser derrotado ou até o final da rodada (se não houver inimigos).
    *   **Balanceamento:** Oferece um aliado temporário para absorver dano ou adicionar poder de fogo. O custo e a duração limitada garantem que não seja excessivamente dominante.

*   **Fúria Elemental:**
    *   **Custo:** 4 EP
    *   **Efeito:** Causa 6 de dano mágico a todos os inimigos em linha reta a partir do invocador (até 5 hexágonos de distância). 
    *   **Balanceamento:** Um ataque poderoso em linha, ideal para limpar corredores ou atingir múltiplos inimigos alinhados. Alto custo para um efeito de alto impacto.

*   **Escudo Divino:**
    *   **Custo:** 2 EP
    *   **Efeito:** Todos os heróis no Mapa de Batalha recebem um escudo que absorve os próximos 5 pontos de dano. Este escudo dura até ser quebrado ou até o final da rodada.
    *   **Balanceamento:** Habilidade defensiva de alto valor, capaz de proteger o grupo de um ataque massivo. O custo moderado permite seu uso em momentos críticos.





### 2.4. Baralho de Inimigos

Os inimigos são a principal fonte de desafio em Ilhas Elementais. Cada tipo de inimigo possui atributos e habilidades que exigem diferentes abordagens táticas dos jogadores. O balanceamento dos inimigos considera sua Vida, Dano, Defesa e habilidades especiais, bem como a ilha em que aparecem.

#### 2.4.1. Inimigos Comuns (Exemplos por Ilha)

*   **Ilha da Terra - Golem de Lama:**
    *   **Vida:** 6
    *   **Dano:** 2 (Corpo a Corpo)
    *   **Defesa:** 1
    *   **Habilidade:** **Lento** (Movimento: 1 hexágono por turno).
    *   **Balanceamento:** Inimigo básico e resistente, ideal para o início do jogo. Sua lentidão o torna previsível, mas sua defesa exige mais ataques.

*   **Ilha do Fogo - Salamandra Flamejante:**
    *   **Vida:** 5
    *   **Dano:** 3 (Corpo a Corpo)
    *   **Defesa:** 0
    *   **Habilidade:** **Aura de Queimadura** (Causa 1 de dano a heróis adjacentes no início do turno do inimigo).
    *   **Balanceamento:** Frágil, mas com alto dano e uma habilidade de área que pune o posicionamento próximo. Incentiva ataques à distância.

*   **Ilha da Água - Elemental da Corrente:**
    *   **Vida:** 4
    *   **Dano:** 2 (Corpo a Corpo)
    *   **Defesa:** 0
    *   **Habilidade:** **Fluxo Rápido** (Movimento: 3 hexágonos por turno).
    *   **Balanceamento:** Pouca vida, mas extremamente rápido. Pode flanquear heróis ou alcançar alvos vulneráveis rapidamente. Prioriza o controle de movimento.

*   **Ilha do Ar - Harpia Ventania:**
    *   **Vida:** 5
    *   **Dano:** 2 (À Distância - 2 hexágonos)
    *   **Defesa:** 0
    *   **Habilidade:** **Rajada de Vento** (Pode empurrar um herói 1 hexágono para longe após atacar).
    *   **Balanceamento:** Inimigo à distância que pode desorganizar o posicionamento dos heróis. Exige que os heróis se aproximem para eliminá-lo.

#### 2.4.2. Mini-Chefes (Exemplos)

*   **Ilha da Terra - Gigante de Pedra:**
    *   **Vida:** 15
    *   **Dano:** 4 (Corpo a Corpo)
    *   **Defesa:** 2
    *   **Habilidade:** **Pele Rochosa** (Reduz todo o dano recebido em 1 ponto). **Esmagar** (Ataque em área de 1 hexágono adjacente, causa 3 de dano a todos os heróis na área).
    *   **Balanceamento:** Um mini-chefe resistente que exige ataques coordenados e pode punir o agrupamento de heróis.

#### 2.4.3. Chefes (Bosses) (Exemplos)

*   **Ilha da Terra - Ancião da Montanha:**
    *   **Vida:** 30
    *   **Dano:** 5 (Corpo a Corpo)
    *   **Defesa:** 3
    *   **Mecânicas Especiais:**
        *   **Terremoto:** A cada 3 turnos, o Ancião da Montanha causa 2 de dano a todos os heróis no mapa e os deixa **Atordoados** por 1 turno (requer teste de Defesa).
        *   **Invocar Golems:** A cada 2 turnos, invoca 2 Golems de Lama em hexágonos vazios próximos.
        *   **Fase 2 (20% de Vida):** Sua Defesa aumenta para 5. Seus ataques causam +1 de dano.
    *   **Balanceamento:** Um chefe que exige gerenciamento de dano em área, controle de multidão e a capacidade de lidar com inimigos adicionais. A Fase 2 aumenta a pressão e o desafio.

#### 2.4.4. Chefe Final (Exemplo Conceitual)

*   **O Devorador de Almas:**
    *   **Vida:** 50
    *   **Dano:** 6 (Corpo a Corpo/Mágico)
    *   **Defesa:** 4
    *   **Mecânicas Especiais:** Múltiplas fases, habilidades que drenam Vida e Energia dos heróis, invocações de inimigos poderosos, e ataques que afetam todo o mapa. Exigirá a coordenação perfeita de todas as habilidades e cartas dos heróis.
    *   **Balanceamento:** O desafio supremo do jogo, projetado para testar todas as habilidades e estratégias aprendidas pelos jogadores. Requer um planejamento meticuloso e execução impecável.

O design dos inimigos é fundamental para criar uma curva de dificuldade progressiva e garantir que cada encontro seja único e desafiador. O playtesting será crucial para ajustar esses valores e habilidades para um balanceamento ideal.





## 3. Nomenclatura e Descrição das Cartas

Para cada tipo de carta, é essencial estabelecer uma nomenclatura consistente e criar descrições que sejam claras, concisas e imersivas, contribuindo para a atmosfera do jogo. As descrições devem transmitir o efeito da carta de forma inequívoca e, quando apropriado, adicionar sabor narrativo.

### 3.1. Nomenclatura e Descrição de Magias

As magias devem ter nomes que reflitam seu elemento, efeito e poder. A descrição deve incluir o custo de Energia, o tipo de dano (se aplicável), o alcance, a área de efeito e quaisquer efeitos adicionais.

#### 3.1.1. Magias Comuns

*   **Seta de Fogo:** Uma pequena chama conjurada na ponta dos dedos, disparada com precisão contra um único alvo. Causa 3 de dano mágico. Custo: 1 EP. Alcance: 3 hexágonos.
*   **Cura Leve:** Uma suave luz esverdeada emana das mãos do conjurador, restaurando ferimentos menores. Restaura 4 de Vida para um aliado. Custo: 2 EP. Alcance: 2 hexágonos.
*   **Escudo de Pedra:** Uma barreira temporária de rocha e terra se materializa, protegendo um aliado de ataques iminentes. Concede +2 de Defesa a um aliado por 1 turno. Custo: 1 EP. Alcance: 1 hexágono.

#### 3.1.2. Magias Raras

*   **Bola de Fogo:** Uma esfera flamejante irrompe das mãos do Mago, explodindo em um inferno de chamas que consome tudo em seu caminho. Causa 5 de dano mágico a todos os inimigos em uma área de 3x3 hexágonos. Custo: 3 EP. Alcance: 4 hexágonos.
*   **Flecha Congelante:** Uma flecha imbuída com o frio cortante do inverno, capaz de paralisar até os mais ferozes adversários. Causa 3 de dano à distância a um único alvo e o deixa **Congelado** por 1 turno. Custo: 2 EP. Alcance: 5 hexágonos.
*   **Drenagem de Alma:** O Bruxo estende a mão, sugando a essência vital de seu inimigo para fortalecer-se. Causa 4 de dano mágico a um único alvo e o Bruxo recupera 2 de Vida. Custo: 3 EP. Alcance: 1 hexágono (adjacente).

#### 3.1.3. Magias Épicas

*   **Meteoro:** Uma rocha incandescente desce dos céus, colidindo com a terra em uma explosão cataclísmica que devasta a área. Causa 8 de dano mágico a todos os inimigos em uma área de 5x5 hexágonos. Custo: 5 EP. Alcance: Ilimitado (alvo em qualquer hexágono visível).
*   **Ressurreição:** Um milagre de luz e vida, capaz de trazer um herói de volta da beira da morte. Revive um aliado nocauteado com metade de sua Vida máxima. Custo: 6 EP. Alcance: 2 hexágonos.
*   **Bênção do Ancião:** A sabedoria e o poder dos antigos espíritos elementais infundem os heróis, concedendo-lhes força e vitalidade renovadas. Todos os aliados recuperam 3 de Vida e recebem +1 de Dano por 2 turnos. Custo: 4 EP. Alcance: Global (todos os heróis no mapa).

### 3.2. Nomenclatura e Descrição de Buffs e Debuffs

Nomes devem ser claros e descritivos do efeito. As descrições devem indicar o custo, o alvo, o efeito e a duração.

#### 3.2.1. Buffs

*   **Vigor do Guerreiro:** Uma onda de adrenalina e determinação fortalece o corpo e a mente. Um aliado recebe +1 de Dano e +1 de Defesa por 2 turnos. Custo: 1 EP. Alcance: 1 hexágono (adjacente).
*   **Agilidade Arcana:** Uma brisa mágica impulsiona os passos, tornando o movimento leve e rápido. Um aliado pode mover-se 1 hexágono adicional por 2 turnos. Custo: 1 EP. Alcance: 2 hexágonos.
*   **Benção da Natureza:** A energia vital da floresta envolve um aliado, curando gradualmente suas feridas. Um aliado recupera 2 de Vida no início de cada um dos seus próximos 2 turnos. Custo: 2 EP. Alcance: 2 hexágonos.

#### 3.2.2. Debuffs

*   **Maldição da Fraqueza:** Uma aura de desespero envolve o inimigo, drenando sua força e resistência. Um inimigo sofre -1 de Dano e -1 de Defesa por 2 turnos. Custo: 1 EP. Alcance: 3 hexágonos.
*   **Raízes Enredantes:** Raízes mágicas brotam do chão, prendendo firmemente o inimigo no lugar. Um inimigo fica **Enraizado** por 1 turno (não pode mover-se). Custo: 1 EP. Alcance: 2 hexágonos.
*   **Névoa Tóxica:** Uma nuvem esverdeada e sufocante se espalha, corroendo a vitalidade dos inimigos. Todos os inimigos em uma área de 3x3 hexágonos ficam **Envenenados** por 2 turnos (sofrem 1 de dano no início de cada turno). Custo: 2 EP. Alcance: 4 hexágonos.

### 3.3. Nomenclatura e Descrição de Invocação

Nomes devem ser impactantes e a descrição deve detalhar o que é invocado, seus atributos e como ele age.

*   **Guardião da Floresta:** Um antigo espírito arbóreo emerge da terra, pronto para defender os inocentes. Invoca um Guardião da Floresta (Vida: 8, Dano: 3, Defesa: 1) em um hexágono adjacente ao invocador. O Guardião age imediatamente após o invocador e permanece no campo de batalha até ser derrotado ou até o final da rodada (se não houver inimigos). Custo: 3 EP.
*   **Fúria Elemental:** A energia bruta dos elementos se manifesta em uma onda de destruição. Causa 6 de dano mágico a todos os inimigos em linha reta a partir do invocador (até 5 hexágonos de distância). Custo: 4 EP.
*   **Escudo Divino:** Uma barreira de luz celestial envolve os heróis, protegendo-os de todo o mal. Todos os heróis no Mapa de Batalha recebem um escudo que absorve os próximos 5 pontos de dano. Este escudo dura até ser quebrado ou até o final da rodada. Custo: 2 EP.

### 3.4. Nomenclatura e Descrição de Inimigos

Nomes devem ser evocativos e a descrição deve incluir atributos, habilidades e uma breve história ou característica que os torne memoráveis.

#### 3.4.1. Inimigos Comuns

*   **Golem de Lama (Ilha da Terra):** Uma criatura lenta e robusta, moldada a partir da lama e da terra. Vida: 6, Dano: 2, Defesa: 1. Habilidade: **Lento** (Movimento: 1 hexágono por turno).
*   **Salamandra Flamejante (Ilha do Fogo):** Um réptil ardente que exala calor e chamas, deixando um rastro de destruição. Vida: 5, Dano: 3, Defesa: 0. Habilidade: **Aura de Queimadura** (Causa 1 de dano a heróis adjacentes no início do turno do inimigo).
*   **Elemental da Corrente (Ilha da Água):** Uma forma fluida de água, rápida e evasiva, que se move com a força de uma correnteza. Vida: 4, Dano: 2, Defesa: 0. Habilidade: **Fluxo Rápido** (Movimento: 3 hexágonos por turno).
*   **Harpia Ventania (Ilha do Ar):** Uma criatura alada que domina os ventos, atacando de longe e desorientando seus inimigos com rajadas de ar. Vida: 5, Dano: 2 (À Distância - 2 hexágonos), Defesa: 0. Habilidade: **Rajada de Vento** (Pode empurrar um herói 1 hexágono para longe após atacar).

#### 3.4.2. Mini-Chefes

*   **Gigante de Pedra (Ilha da Terra):** Uma montanha ambulante de rocha e musgo, com punhos capazes de esmagar até os mais bravos heróis. Vida: 15, Dano: 4, Defesa: 2. Habilidade: **Pele Rochosa** (Reduz todo o dano recebido em 1 ponto). **Esmagar** (Ataque em área de 1 hexágono adjacente, causa 3 de dano a todos os heróis na área).

#### 3.4.3. Chefes (Bosses)

*   **Ancião da Montanha (Ilha da Terra):** Um espírito ancestral da terra, corrompido pelo mal, que comanda a própria rocha e treme o chão com sua fúria. Vida: 30, Dano: 5, Defesa: 3. Mecânicas Especiais: **Terremoto** (A cada 3 turnos, causa 2 de dano a todos os heróis no mapa e os deixa **Atordoados** por 1 turno). **Invocar Golems** (A cada 2 turnos, invoca 2 Golems de Lama). **Fase 2 (20% de Vida):** Sua Defesa aumenta para 5. Seus ataques causam +1 de dano.

#### 3.4.4. Chefe Final

*   **O Devorador de Almas:** Uma entidade abissal, a personificação do mal que corrompeu as ilhas, buscando consumir toda a vida e energia. Vida: 50, Dano: 6 (Corpo a Corpo/Mágico), Defesa: 4. Mecânicas Especiais: Múltiplas fases, habilidades que drenam Vida e Energia dos heróis, invocações de inimigos poderosos, e ataques que afetam todo o mapa. A descrição completa será detalhada em um documento separado de Design de Chefes.

Esta seção fornece uma base para a criação das artes e textos finais das cartas, garantindo consistência e imersão no universo de Ilhas Elementais.



