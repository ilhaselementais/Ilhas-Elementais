// Todas as cartas do jogo Ilhas Elementais
const gameData = {
    magicCommon: [
        // Cartas de Magia Comuns 1-10
        {
            name: "Seta de Fogo",
            type: "Magia",
            cost: "1 EP",
            effect: "Causa 3 de dano mágico a um único alvo. Alcance: 3 hexágonos.",
            description: "Uma flecha flamejante que busca seu alvo com precisão ardente.",
            rarity: "Comum",
            element: "Fogo",
            category: "magic"
        },
        {
            name: "Cura Leve",
            type: "Magia",
            cost: "2 EP",
            effect: "Restaura 4 de Vida para um aliado. Alcance: 2 hexágonos.",
            description: "Um toque suave de energia vital que acalma feridas leves.",
            rarity: "Comum",
            element: "Luz",
            category: "magic"
        },
        {
            name: "Escudo de Pedra",
            type: "Magia",
            cost: "1 EP",
            effect: "Concede +2 de Defesa a um aliado por 1 turno. Alcance: 1 hexágono.",
            description: "Uma barreira rochosa temporária que desvia ataques.",
            rarity: "Comum",
            element: "Terra",
            category: "magic"
        },
        {
            name: "Rajada de Vento",
            type: "Magia",
            cost: "1 EP",
            effect: "Empurra um inimigo adjacente 1 hexágono para longe. Não causa dano.",
            description: "Uma lufada de ar concentrada capaz de desestabilizar oponentes.",
            rarity: "Comum",
            element: "Ar",
            category: "magic"
        },
        {
            name: "Espinhos da Terra",
            type: "Magia",
            cost: "2 EP",
            effect: "Causa 2 de dano físico a todos os inimigos em uma linha de 3 hexágonos.",
            description: "Espinhos afiados brotam do solo, perfurando quem estiver em seu caminho.",
            rarity: "Comum",
            element: "Terra",
            category: "magic"
        },
        {
            name: "Gota Ácida",
            type: "Magia",
            cost: "1 EP",
            effect: "Causa 1 de dano de veneno por 2 turnos a um único alvo. Alcance: 2 hexágonos.",
            description: "Uma gota corrosiva que lentamente consome a armadura do inimigo.",
            rarity: "Comum",
            element: "Água",
            category: "magic"
        },
        {
            name: "Chama Cintilante",
            type: "Magia",
            cost: "1 EP",
            effect: "Causa 2 de dano mágico a um único alvo. Se o alvo estiver adjacente, causa 1 de dano adicional.",
            description: "Uma pequena chama que arde mais forte quanto mais perto do inimigo.",
            rarity: "Comum",
            element: "Fogo",
            category: "magic"
        },
        {
            name: "Névoa Curativa",
            type: "Magia",
            cost: "3 EP",
            effect: "Restaura 2 de Vida para todos os aliados em uma área de 3x3 hexágonos.",
            description: "Uma névoa suave e esverdeada que acalma as dores e cura os ferimentos.",
            rarity: "Comum",
            element: "Luz",
            category: "magic"
        },
        {
            name: "Barreira de Gelo",
            type: "Magia",
            cost: "2 EP",
            effect: "Cria uma barreira de gelo em um hexágono adjacente por 1 turno. Inimigos não podem atravessar.",
            description: "Uma parede translúcida de gelo que bloqueia o avanço inimigo.",
            rarity: "Comum",
            element: "Água",
            category: "magic"
        },
        {
            name: "Terremoto Menor",
            type: "Magia",
            cost: "2 EP",
            effect: "Causa 1 de dano físico a todos os inimigos adjacentes e os empurra 1 hexágono para longe.",
            description: "O chão treme, desequilibrando os inimigos próximos e abrindo pequenas fendas.",
            rarity: "Comum",
            element: "Terra",
            category: "magic"
        },
        // Cartas de Magia Comuns 11-20
        {
            name: "Lâmina de Vento",
            type: "Magia",
            cost: "2 EP",
            effect: "Causa 4 de dano físico a um único alvo. Alcance: 4 hexágonos.",
            description: "Uma lâmina invisível de ar cortante que fatia através do campo de batalha.",
            rarity: "Comum",
            element: "Ar",
            category: "magic"
        },
        {
            name: "Toque Curativo",
            type: "Magia",
            cost: "1 EP",
            effect: "Restaura 2 de Vida para um aliado adjacente.",
            description: "Um toque suave que alivia a dor e acelera a recuperação.",
            rarity: "Comum",
            element: "Luz",
            category: "magic"
        },
        {
            name: "Raio de Luz",
            type: "Magia",
            cost: "2 EP",
            effect: "Causa 4 de dano mágico a um único alvo. Ignora 1 ponto de Defesa.",
            description: "Um feixe de luz concentrado que perfura as defesas inimigas.",
            rarity: "Comum",
            element: "Luz",
            category: "magic"
        },
        {
            name: "Passos Leves",
            type: "Magia",
            cost: "1 EP",
            effect: "Aumenta o Movimento de um aliado em +1 por 1 turno. Alcance: 1 hexágono.",
            description: "Uma bênção que torna os passos mais ágeis e silenciosos.",
            rarity: "Comum",
            element: "Ar",
            category: "magic"
        },
        {
            name: "Nuvem de Fumaça",
            type: "Magia",
            cost: "1 EP",
            effect: "Cria uma nuvem de fumaça em uma área de 2x2 hexágonos por 1 turno. Inimigos dentro da nuvem têm -1 Dano.",
            description: "Uma cortina de fumaça que confunde e enfraquece os inimigos.",
            rarity: "Comum",
            element: "Ar",
            category: "magic"
        },
        {
            name: "Semente Explosiva",
            type: "Magia",
            cost: "2 EP",
            effect: "Planta uma semente em um hexágono adjacente. No início do próximo turno, a semente explode, causando 3 de dano físico a todos os inimigos adjacentes a ela.",
            description: "Uma semente mágica que cresce rapidamente e libera uma explosão de energia.",
            rarity: "Comum",
            element: "Terra",
            category: "magic"
        },
        {
            name: "Corrente Elétrica",
            type: "Magia",
            cost: "2 EP",
            effect: "Causa 2 de dano mágico a um alvo e salta para um inimigo adjacente, causando 1 de dano. Alcance: 3 hexágonos.",
            description: "Um raio que salta de inimigo para inimigo, eletrocutando-os.",
            rarity: "Comum",
            element: "Ar",
            category: "magic"
        },
        {
            name: "Desviar Ataque",
            type: "Magia",
            cost: "1 EP",
            effect: "O próximo ataque recebido por um aliado adjacente tem 50% de chance de ser desviado (não causa dano).",
            description: "Uma breve distorção da realidade que desvia o golpe fatal.",
            rarity: "Comum",
            element: "Geral",
            category: "magic"
        },
        {
            name: "Chamado da Natureza",
            type: "Magia",
            cost: "2 EP",
            effect: "Restaura 1 EP para todos os aliados em uma área de 3x3 hexágonos.",
            description: "A energia da natureza flui, revitalizando os espíritos dos heróis.",
            rarity: "Comum",
            element: "Geral",
            category: "magic"
        }
    ],
    magicRare: [
        {
            name: "Bola de Fogo",
            type: "Magia",
            cost: "3 EP",
            effect: "Causa 5 de dano mágico a todos os inimigos em área de 3x3 hexágonos. Alcance: 4 hexágonos.",
            description: "Uma esfera de chamas intensas que incinera tudo em seu caminho.",
            rarity: "Rara",
            element: "Fogo",
            category: "magic"
        },
        {
            name: "Flecha Congelante",
            type: "Magia",
            cost: "2 EP",
            effect: "Causa 3 de dano à distância a um único alvo e o congela por 1 turno (não pode agir ou mover-se).",
            description: "Uma flecha de gelo que não apenas perfura, mas também paralisa o inimigo com um frio intenso.",
            rarity: "Rara",
            element: "Água",
            category: "magic"
        },
        {
            name: "Regeneração",
            type: "Magia",
            cost: "3 EP",
            effect: "Restaura 3 de Vida para um aliado no início de cada um dos próximos 2 turnos. Alcance: 2 hexágonos.",
            description: "Uma bênção da natureza que acelera a cura e a recuperação.",
            rarity: "Rara",
            element: "Luz",
            category: "magic"
        },
        {
            name: "Tempestade de Areia",
            type: "Magia",
            cost: "3 EP",
            effect: "Causa 2 de dano físico a todos os inimigos em uma área de 5x5 hexágonos e reduz a Defesa deles em 1 por 1 turno. Alcance: Global.",
            description: "Uma violenta tempestade de areia que cega e enfraquece os inimigos.",
            rarity: "Rara",
            element: "Terra",
            category: "magic"
        },
        {
            name: "Prisão de Vinhas",
            type: "Magia",
            cost: "2 EP",
            effect: "Enraíza todos os inimigos em uma área de 3x3 hexágonos por 1 turno. Alcance: 3 hexágonos.",
            description: "Vinhas espessas e resistentes brotam do chão, prendendo múltiplos inimigos.",
            rarity: "Rara",
            element: "Terra",
            category: "magic"
        }
    ],
    magicEpic: [
        {
            name: "Meteoro",
            type: "Magia",
            cost: "5 EP",
            effect: "Causa 8 de dano mágico em área de 5x5 hexágonos. Alcance: 5 hexágonos.",
            description: "Uma rocha flamejante desce dos céus, pulverizando tudo em seu impacto.",
            rarity: "Épica",
            element: "Fogo",
            category: "magic"
        },
        {
            name: "Ressurreição",
            type: "Magia",
            cost: "6 EP",
            effect: "Revive um aliado nocauteado com metade da Vida máxima. Alcance: Global.",
            description: "Um milagre que traz um companheiro de volta do limiar da morte.",
            rarity: "Épica",
            element: "Luz",
            category: "magic"
        },
        {
            name: "Tempestade Elemental",
            type: "Magia",
            cost: "7 EP",
            effect: "Invoca uma tempestade que causa 3 de dano mágico a todos os inimigos no mapa por 2 turnos. A tempestade também pode aplicar aleatoriamente Queimadura, Congelamento ou Enraizar.",
            description: "Os elementos se enfurecem, desencadeando um caos devastador sobre o campo de batalha.",
            rarity: "Épica",
            element: "Geral",
            category: "magic"
        }
    ],
    buffs: [
        {
            name: "Força do Urso",
            type: "Buff",
            cost: "2 EP",
            effect: "Concede +2 de Dano a um aliado por 2 turnos. Alcance: 1 hexágono.",
            description: "O poder selvagem do urso flui através do herói, aumentando sua força.",
            rarity: "Comum",
            element: "Geral",
            category: "buff"
        },
        {
            name: "Velocidade da Raposa",
            type: "Buff",
            cost: "1 EP",
            effect: "Aumenta o Movimento de um aliado em +2 por 1 turno. Alcance: 1 hexágono.",
            description: "A agilidade da raposa concede movimentos rápidos e precisos.",
            rarity: "Comum",
            element: "Geral",
            category: "buff"
        },
        {
            name: "Pele de Ferro",
            type: "Buff",
            cost: "2 EP",
            effect: "Concede +3 de Defesa a um aliado por 1 turno. Alcance: 1 hexágono.",
            description: "A pele do herói se torna dura como ferro, resistindo aos ataques mais ferozes.",
            rarity: "Comum",
            element: "Terra",
            category: "buff"
        },
        {
            name: "Bênção Elemental",
            type: "Buff",
            cost: "3 EP",
            effect: "Concede +1 de Dano e +1 de Defesa a um aliado por 3 turnos. Alcance: 2 hexágonos.",
            description: "Uma bênção dos elementos que fortalece corpo e espírito.",
            rarity: "Rara",
            element: "Geral",
            category: "buff"
        }
    ],
    debuffs: [
        {
            name: "Maldição da Fraqueza",
            type: "Debuff",
            cost: "1 EP",
            effect: "Inimigo sofre -1 Dano e -1 Defesa por 2 turnos. Alcance: 2 hexágonos.",
            description: "Uma aura de fraqueza envolve o inimigo, diminuindo sua força e resistência.",
            rarity: "Comum",
            element: "Sombrio",
            category: "debuff"
        },
        {
            name: "Lentidão",
            type: "Debuff",
            cost: "1 EP",
            effect: "Inimigo tem seu Movimento reduzido em 1 por 2 turnos. Alcance: 2 hexágonos.",
            description: "O tempo parece se arrastar para o inimigo, tornando seus movimentos lentos.",
            rarity: "Comum",
            element: "Geral",
            category: "debuff"
        },
        {
            name: "Veneno Corrosivo",
            type: "Debuff",
            cost: "1 EP",
            effect: "Inimigo sofre 2 de dano de veneno por 2 turnos. Alcance: 2 hexágonos.",
            description: "Um veneno potente que corrói a carne e a armadura do inimigo.",
            rarity: "Comum",
            element: "Água",
            category: "debuff"
        },
        {
            name: "Cegueira",
            type: "Debuff",
            cost: "2 EP",
            effect: "Inimigo tem 50% de chance de errar ataques por 1 turno. Alcance: 3 hexágonos.",
            description: "Uma escuridão repentina envolve os olhos do inimigo, cegando-o.",
            rarity: "Comum",
            element: "Sombrio",
            category: "debuff"
        }
    ],
    summons: [
        {
            name: "Lobo Espiritual",
            type: "Invocação",
            cost: "3 EP",
            effect: "Invoca um Lobo Espiritual (Vida: 6, Dano: 3, Defesa: 1, Movimento: 3) em um hexágono adjacente. O Lobo age imediatamente.",
            description: "Um espírito leal da floresta que luta ao seu lado.",
            rarity: "Comum",
            element: "Geral",
            category: "summon"
        },
        {
            name: "Elemental de Fogo Menor",
            type: "Invocação",
            cost: "4 EP",
            effect: "Invoca um Elemental de Fogo Menor (Vida: 8, Dano: 4, Defesa: 1, Movimento: 2, Habilidade: Aura de Fogo - causa 1 de dano de fogo a inimigos adjacentes no início do turno) em um hexágono adjacente. O Elemental age imediatamente.",
            description: "Uma pequena criatura de chamas, pronta para incinerar seus inimigos.",
            rarity: "Rara",
            element: "Fogo",
            category: "summon"
        },
        {
            name: "Gólem de Pedra",
            type: "Invocação",
            cost: "5 EP",
            effect: "Invoca um Gólem de Pedra (Vida: 10, Dano: 5, Defesa: 2, Movimento: 1, Habilidade: Resistência - recebe -1 de dano de todas as fontes) em um hexágono adjacente. O Gólem age imediatamente.",
            description: "Uma criatura robusta de pedra, um baluarte inabalável na batalha.",
            rarity: "Rara",
            element: "Terra",
            category: "summon"
        }
    ],
    enemies: [
        // Inimigos da Terra
        {
            name: "Golem de Lama",
            type: "Inimigo Comum",
            element: "Terra",
            vida: 6,
            dano: 2,
            defesa: 1,
            movimento: 1,
            habilidade: "Lento - Este inimigo só pode mover-se 1 hexágono por turno.",
            description: "Uma criatura pesada e disforme, feita de lama e detritos, que avança lentamente, mas com força bruta.",
            category: "enemy"
        },
        {
            name: "Escavador de Túneis",
            type: "Inimigo Comum",
            element: "Terra",
            vida: 5,
            dano: 2,
            defesa: 1,
            movimento: 2,
            habilidade: "Emboscada - No início do seu turno, este inimigo pode surgir de qualquer hexágono de terreno rochoso adjacente a um herói.",
            description: "Uma criatura subterrânea com garras afiadas, especialista em ataques surpresa.",
            category: "enemy"
        },
        // Inimigos do Fogo
        {
            name: "Salamandra Flamejante",
            type: "Inimigo Comum",
            element: "Fogo",
            vida: 4,
            dano: 3,
            defesa: 0,
            movimento: 2,
            habilidade: "Rastro de Fogo - Deixa um rastro de fogo nos hexágonos por onde passa, causando 1 de dano a heróis que entrarem neles.",
            description: "Uma pequena criatura reptiliana que arde em chamas perpétuas, deixando um rastro de destruição.",
            category: "enemy"
        },
        // Inimigos da Água
        {
            name: "Elemental da Corrente",
            type: "Inimigo Comum",
            element: "Água",
            vida: 6,
            dano: 2,
            defesa: 1,
            movimento: 3,
            habilidade: "Correnteza - Ao atacar, empurra o alvo 1 hexágono para longe.",
            description: "Uma criatura fluida feita de água, que manipula as correntes para desorientar seus inimigos.",
            category: "enemy"
        },
        // Inimigos do Ar
        {
            name: "Harpia Ventania",
            type: "Inimigo Comum",
            element: "Ar",
            vida: 5,
            dano: 2,
            defesa: 0,
            movimento: 4,
            habilidade: "Voo Rápido - Pode se mover sobre obstáculos e inimigos sem custo adicional.",
            description: "Uma criatura alada ágil, que ataca com garras afiadas e voa com a velocidade do vento.",
            category: "enemy"
        },
        // Mini-Chefes
        {
            name: "Gigante de Pedra",
            type: "Mini-Chefe",
            element: "Terra",
            vida: 15,
            dano: 5,
            defesa: 3,
            movimento: 1,
            habilidade: "Pele Rochosa - Recebe -2 de dano de ataques físicos. Esmagar - Uma vez por turno, pode causar 7 de dano a um herói adjacente e atordoá-lo por 1 turno.",
            description: "Um gigante colossal feito de rocha e terra, que esmaga seus inimigos com força bruta.",
            category: "enemy"
        },
        // Chefes
        {
            name: "Ancião da Montanha",
            type: "Chefe",
            element: "Terra",
            vida: 25,
            dano: 6,
            defesa: 4,
            movimento: 1,
            habilidade: "Pele de Adamantina - Recebe -3 de dano de todas as fontes. Terremoto - Uma vez a cada 3 turnos, causa 5 de dano físico a todos os heróis no mapa e os atordoa por 1 turno.",
            description: "Um ser ancestral de pedra e terra, o guardião supremo da Ilha da Terra, cuja fúria pode abalar o mundo.",
            category: "enemy"
        },
        {
            name: "Senhor do Vulcão",
            type: "Chefe",
            element: "Fogo",
            vida: 22,
            dano: 7,
            defesa: 2,
            movimento: 2,
            habilidade: "Corpo de Magma - Causa 3 de dano de fogo a heróis adjacentes no início do seu turno. Chuva de Meteoros - Uma vez a cada 3 turnos, invoca 3 meteoros que causam 4 de dano de fogo em áreas de 3x3 hexágonos aleatórias no mapa.",
            description: "O governante flamejante da Ilha do Fogo, um ser de pura destruição vulcânica.",
            category: "enemy"
        },
        // Chefe Final
        {
            name: "Lorde das Sombras Eternas",
            type: "Chefe Final",
            element: "Sombrio",
            vida: 40,
            dano: 8,
            defesa: 5,
            movimento: 3,
            habilidade: "Mestre dos Elementos - Pode usar qualquer habilidade elemental uma vez por turno. Ressurreição Sombria - Quando derrotado pela primeira vez, revive com metade da vida e ganha +2 de Dano. Vórtice do Caos - Uma vez a cada 4 turnos, causa 6 de dano mágico a todos os heróis e os teleporta para posições aleatórias no mapa.",
            description: "O antagonista supremo, um ser de poder incomensurável que corrompeu as ilhas elementais. Apenas os heróis mais corajosos e unidos podem esperar derrotá-lo.",
            category: "enemy"
        }
    ]
};
