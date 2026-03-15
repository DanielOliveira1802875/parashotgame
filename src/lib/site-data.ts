export type Game = {
  slug: string;
  title: string;
  shortDescription: string;
  summary: string;
  ageRange: string;
  duration: string;
  groupSize: string;
  energy: string;
  materials: string[];
  steps: string[];
  adultTip: string;
  childPhrase: string;
  safety: string[];
  skills: string[];
  illustration: string;
  illustrationAlt: string;
};

export const homeHighlights = [
  {
    title: "Mexer o corpo",
    description:
      "As crianças saltam, abanam, correm e aprendem a controlar melhor os movimentos.",
  },
  {
    title: "Brincar em grupo",
    description:
      "O paraquedas funciona melhor quando todos ajudam, esperam pela vez e ouvem as instruções.",
  },
  {
    title: "Criar momentos calmos",
    description:
      "O paraquedas também serve para histórias, respiração e atenção, não só para correr e rir.",
  },
];

export const games: Game[] = [
  {
    slug: "ondas-do-mar",
    title: "Ondas do Mar",
    shortDescription:
      "Todos seguram no paraquedas e fazem ondas pequeninas e ondas grandes, como se fosse o mar.",
    summary:
      "Este é um dos jogos mais simples para começar. Ajuda as crianças a ouvir, imitar ritmos e trabalhar o grupo todo ao mesmo tempo.",
    ageRange: "4-5 anos",
    duration: "5-8 min",
    groupSize: "6-12 crianças",
    energy: "Baixa a média",
    materials: ["Paraquedas", "Espaço livre à volta"],
    steps: [
      "Cada criança segura uma pega e fica em roda.",
      "O adulto diz “mar calmo” e todos mexem o paraquedas devagar.",
      "Depois diz “ondas grandes” e todos levantam e baixam os braços com mais força.",
      "Podem alternar entre mar calmo, mar agitado e tempestade.",
      "No fim, todos param e escutam o silêncio do mar.",
    ],
    adultTip:
      "Começa com movimentos lentos e usa palavras fáceis. O segredo é o grupo mexer ao mesmo tempo, não a velocidade.",
    childPhrase: "Vamos fazer um mar pequenino... e agora um mar gigante!",
    safety: [
      "Deixar espaço suficiente para os braços subirem sem bater em ninguém.",
      "Pedir às crianças para segurarem sempre na pega e não no pano solto.",
      "Evitar movimentos muito bruscos se o grupo ainda está a aprender.",
    ],
    skills: ["Coordenação", "Escuta", "Ritmo", "Cooperação"],
    illustration: "/images/02-ondas-do-mar.svg",
    illustrationAlt: "Crianças a brincar com o paraquedas na sala.",
  },
  {
    slug: "pipocas-saltitonas",
    title: "Pipocas Saltitonas",
    shortDescription:
      "As bolinhas leves saltam em cima do paraquedas como se fossem pipocas no ar.",
    summary:
      "É um jogo cheio de surpresa e gargalhadas. Trabalha atenção visual, coordenação e jogo cooperativo.",
    ageRange: "4-5 anos",
    duration: "6-10 min",
    groupSize: "6-12 crianças",
    energy: "Média",
    materials: ["Paraquedas", "3 a 6 bolas leves ou bolas de plástico"],
    steps: [
      "As crianças seguram nas pegas à volta do paraquedas.",
      "O adulto coloca as bolas no centro.",
      "Todos abanam o pano para cima e para baixo para fazer as bolas saltar.",
      "O objetivo é manter as “pipocas” no paraquedas o máximo de tempo possível.",
      "Se quiserem, podem contar juntos quantas ainda ficaram no pano no fim de cada ronda.",
    ],
    adultTip:
      "Usa poucas bolas na primeira tentativa. Quando o grupo estiver coordenado, adiciona mais uma ou duas.",
    childPhrase: "As pipocas vão saltar! Conseguimos mantê-las no paraquedas?",
    safety: [
      "Escolher bolas muito leves para evitar embates fortes.",
      "Reforçar que ninguém larga a pega para ir apanhar uma bola sem o adulto dizer.",
      "Manter o jogo longe de móveis ou cantos duros.",
    ],
    skills: ["Atenção", "Coordenação", "Partilha", "Contagem simples"],
    illustration: "/images/03-pipocas-saltitonas.svg",
    illustrationAlt: "Crianças a lançar bolinhas no paraquedas.",
  },
  {
    slug: "cogumelo-magico",
    title: "Cogumelo Mágico",
    shortDescription:
      "O grupo levanta o paraquedas bem alto e senta-se por baixo, criando um “cogumelo” colorido.",
    summary:
      "É um clássico do paraquedas. Cria um momento mágico e calmo, ótimo para alternar com jogos mais mexidos.",
    ageRange: "4-5 anos",
    duration: "5-7 min",
    groupSize: "6-12 crianças",
    energy: "Baixa",
    materials: ["Paraquedas"],
    steps: [
      "Todos seguram nas pegas e colocam o paraquedas ao nível da cintura.",
      "Contam até três com o adulto.",
      "Ao “três”, levantam o paraquedas bem alto.",
      "Quando o pano sobe, todos dão um passo para dentro e sentam-se rapidamente.",
      "Ficam uns segundos debaixo do “cogumelo” a observar as cores e a respirar fundo.",
    ],
    adultTip:
      "Treina primeiro o levantar e sentar sem pressa. O truque é fazer o movimento todos ao mesmo tempo.",
    childPhrase: "Um, dois, três... vamos entrar no cogumelo mágico!",
    safety: [
      "Verificar se o chão é seguro para sentar.",
      "Evitar que as crianças corram para baixo do pano antes do momento certo.",
      "Retirar objetos do chão para ninguém escorregar ou tropeçar.",
    ],
    skills: ["Atenção", "Tempo de reação", "Respiração", "Imaginação"],
    illustration: "/images/04-cogumelo-magico.svg",
    illustrationAlt: "Crianças sentadas debaixo do paraquedas levantado.",
  },
  {
    slug: "troca-de-lugares",
    title: "Troca de Lugares",
    shortDescription:
      "Quando ouvem uma cor ou uma característica, algumas crianças atravessam por baixo do paraquedas e trocam de sítio.",
    summary:
      "Este jogo junta atenção, linguagem e movimento. É ótimo para aprender a esperar e sair no momento certo.",
    ageRange: "4-5 anos",
    duration: "7-10 min",
    groupSize: "6-12 crianças",
    energy: "Média",
    materials: ["Paraquedas"],
    steps: [
      "Todos seguram no paraquedas e fazem ondas suaves.",
      "O adulto diz uma pista simples, como “quem tem camisola azul” ou “quem gosta de maçãs”.",
      "As crianças que se identificam com a pista correm por baixo do paraquedas e trocam de lugar.",
      "O grupo continua a mexer o pano enquanto a troca acontece.",
      "Repetem com pistas fáceis e divertidas.",
    ],
    adultTip:
      "Faz pistas muito claras e curtas. Para esta idade, é melhor chamar só dois a quatro meninos de cada vez.",
    childPhrase: "Quem tem vermelho vai trocar de lugar!",
    safety: [
      "Pedir para atravessar sem empurrar.",
      "Usar ondas suaves, para o pano não tapar demasiado a visão.",
      "Escolher pistas que não deixem sempre as mesmas crianças de fora.",
    ],
    skills: ["Escuta", "Linguagem", "Espera pela vez", "Orientação espacial"],
    illustration: "/images/05-troca-de-lugares.svg",
    illustrationAlt: "Crianças a correr por baixo do paraquedas para trocar de lugar.",
  },
  {
    slug: "tunel-colorido",
    title: "Túnel Colorido",
    shortDescription:
      "Uma criança de cada vez passa por baixo do paraquedas, enquanto o grupo levanta o pano para criar um túnel.",
    summary:
      "É um jogo muito apelativo para crianças pequenas porque mistura movimento, espera pela vez e uma pequena aventura por baixo das cores.",
    ageRange: "4-5 anos",
    duration: "6-8 min",
    groupSize: "6-12 crianças",
    energy: "Média",
    materials: ["Paraquedas"],
    steps: [
      "O grupo segura o paraquedas e levanta-o até formar um arco baixo.",
      "O adulto chama uma criança para passar por baixo do “túnel”.",
      "A criança atravessa a gatinhar ou muito devagar.",
      "Quando chega ao outro lado, volta a segurar numa pega.",
      "Repete-se até todos terem passado pelo túnel.",
    ],
    adultTip:
      "Para manter o grupo atento, combina uma pequena frase para quem entra, como “boa viagem!” ou “já vais!”.",
    childPhrase: "Abre o túnel colorido! Quem vai passar agora?",
    safety: [
      "Escolher apenas uma criança de cada vez para passar por baixo.",
      "Manter o paraquedas a uma altura confortável, sem cair depressa demais.",
      "Se houver mais agitação, trocar a corrida por gatinhar.",
    ],
    skills: ["Confiança", "Motricidade grossa", "Espera pela vez", "Cooperação"],
    illustration: "/images/06-tunel-colorido.svg",
    illustrationAlt: "Uma criança a passar por baixo do paraquedas em forma de túnel.",
  },
  {
    slug: "hora-da-historia",
    title: "Hora da História",
    shortDescription:
      "O paraquedas também pode ser uma manta grande para sentar, ouvir uma história e imaginar aventuras.",
    summary:
      "Nem sempre o melhor jogo é o mais agitado. Esta proposta usa o paraquedas como ponto de encontro para uma atividade tranquila, afetiva e muito especial.",
    ageRange: "4-5 anos",
    duration: "8-12 min",
    groupSize: "6-24 crianças",
    energy: "Baixa",
    materials: ["Paraquedas", "Livro curto ou história inventada"],
    steps: [
      "Estende o paraquedas no chão como se fosse uma grande manta redonda.",
      "As crianças sentam-se à volta ou em cima do pano.",
      "O adulto conta uma história curta, usando as cores do paraquedas na narrativa.",
      "Em alguns momentos, podem levantar e baixar o pano devagar para fazer vento ou mar.",
      "No fim, cada criança pode dizer de que cor gostou mais na história.",
    ],
    adultTip:
      "Funciona muito bem depois de um jogo mais energético, para ajudar o grupo a acalmar sem perder o encanto da atividade.",
    childPhrase: "Vamos sentar-nos no paraquedas e ouvir uma história colorida.",
    safety: [
      "Garantir que o paraquedas fica esticado para ninguém tropeçar nas dobras.",
      "Manter o grupo sentado durante a história, se o objetivo for acalmar.",
      "Escolher uma história curta, adequada à atenção desta faixa etária.",
    ],
    skills: ["Linguagem", "Imaginação", "Atenção", "Regulação"],
    illustration: "/images/07-hora-da-historia.svg",
    illustrationAlt: "Crianças sentadas no paraquedas a ouvir uma história.",
  },
];

export function getGameBySlug(slug?: string) {
  return games.find((game) => game.slug === slug);
}
