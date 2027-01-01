export type LookbookCategory = 'Camisetas' | 'Conjuntos' | 'Polos' | 'Linha Brasil';

export interface HeroState {
  id: string;
  index: string;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  textColor: string;
  captionColor: string;
  scrimClass: string;
  titleScale: number;
}

export interface StackedPhoto {
  id: string;
  src: string;
  alt: string;
  rotate: number;
  zIndex: number;
  objectPosition: string;
  caption: string;
}

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  title: string;
  dropLabel: string;
  category: LookbookCategory;
  image: string;
  alt: string;
  objectPosition?: string;
  row: 1 | 2 | 3 | 4 | 5;
  desktopSpanClass: string;
  desktopHeightClass: string;
  mobileHeightClass: string;
  staggerClass?: string;
  parallaxOffset: number;
  summary: string;
  styleNote: string;
  colorway: string;
  fitNote: string;
  highlights: string[];
}

export interface CommunityPillar {
  id: string;
  label: string;
  period: string;
  title: string;
  quote: string;
  image?: string;
  alt?: string;
  objectPosition?: string;
  overview: string;
  principles: string[];
  tags: Array<{ value: string; label: string }>;
}

export const BRAND_LINKS = {
  whatsappNumber: '5585982130180',
  whatsappDisplay: '+55 (85) 98213-0180',
  whatsappDefaultMessage:
    'Olá Unity Boys! Vim pelo site e gostaria de saber mais sobre as peças.',
  instagramUrl:
    'https://www.instagram.com/unityboys__?gwpx=MTlnbnlmc3JlZWg0cA==',
  instagramHandle: '@unityboys__',
  logoSrc: '/assets/aistudio/logo_unity_crest.png',
};

export const HERO_MEDIA = {
  src: '/assets/aistudio/4_e511fca0.jpeg',
  alt: 'Modelo em estúdio claro usando camiseta branca com estampa gráfica da UNITY BOYS.',
  caption: 'Ninguém constrói algo grandioso sozinho.',
};

export const HERO_STATES: HeroState[] = [
  {
    id: 'state-1',
    index: '01',
    label: 'Estampa Gráfica UB',
    src: '/assets/aistudio/4_e511fca0.jpeg',
    alt: 'Modelo em estúdio claro agachado usando camiseta branca com estampa gráfica UB e bermuda jeans.',
    objectPosition: 'center 36%',
    textColor: '#CE0000',
    captionColor: '#141414',
    scrimClass: 'bg-gradient-to-t from-white/80 via-transparent to-white/25',
    titleScale: 1,
  },
  {
    id: 'state-2',
    index: '02',
    label: 'Logo Unity Boys',
    src: '/assets/aistudio/5_c92fc3e2.jpeg',
    alt: 'Retrato em estúdio escuro com modelo vestindo camiseta preta com logo colorido UNITY BOYS no peito.',
    objectPosition: 'center 16%',
    textColor: '#FFFFFF',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/70 via-black/25 to-black/25',
    titleScale: 0.88,
  },
  {
    id: 'state-3',
    index: '03',
    label: 'White Season',
    src: '/assets/aistudio/2_32a2b342.jpeg',
    alt: 'Modelo caminhando descalço na praia à noite vestindo conjunto off-white UNITY BOYS White Season.',
    objectPosition: 'center 28%',
    textColor: '#FFFFFF',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/65 via-black/15 to-black/25',
    titleScale: 0.9,
  },
  {
    id: 'state-4',
    index: '04',
    label: 'Rosa Essencial',
    src: '/assets/aistudio/7_e49e371d.jpeg',
    alt: 'Modelo sentado em mirante à beira-mar usando camiseta rosa clara e bermuda branca sob céu aberto.',
    objectPosition: 'center 28%',
    textColor: '#CE0000',
    captionColor: '#141414',
    scrimClass: 'bg-gradient-to-t from-white/80 via-transparent to-white/25',
    titleScale: 0.94,
  },
  {
    id: 'state-5',
    index: '05',
    label: 'Acid-Wash UB',
    src: '/assets/aistudio/3_d89b2fed.jpeg',
    alt: 'Modelo em estúdio grafite usando camiseta rosa estonada com estampa gráfica e corrente UB.',
    objectPosition: 'center 18%',
    textColor: '#FFFFFF',
    captionColor: '#FFFFFF',
    scrimClass: 'bg-gradient-to-t from-black/75 via-black/20 to-black/30',
    titleScale: 0.88,
  },
];

export const ABOUT_MEDIA = {
  src: '/assets/aistudio/8_23612bc5.jpeg',
  alt: 'Modelo de óculos escuros em frente a café usando polo branca texturizada com bordado UNITY BOYS.',
};

export const STUDIO_MANIFESTO = {
  purpose:
    'Unity Boys significa "garotos da unidade". Um nome que traduz nossa essência e representa uma identidade construída a partir de um propósito em comum.',
  statement:
    'Acreditamos que nenhuma trajetória é construída individualmente, assim como uma engrenagem. Cada pessoa tem sua importância e cada contribuição move algo maior.',
  origin:
    'Antes de existir uma marca, existia um sonho. Há um ano começávamos a tornar esse sonho realidade. O que nasceu como um projeto entre amigos foi ganhando forma, construindo identidade, firmando parcerias e alcançando pessoas e lugares que no início talvez nem imaginássemos.',
  gratitude:
    'A cada cliente, parceiro, colaborador e amigo, nossa sincera gratidão pela confiança, pelo apoio e por fazerem parte dessa trajetória. O maior valor dessa caminhada não está apenas na marca que construímos, mas nas relações que criamos. Essa conquista é nossa.',
  commitments: [
    {
      index: '01',
      title: 'Identidade Antes da Peça',
      detail:
        'Vestir Unity Boys vai além de escolher uma camiseta: é carregar uma ideia de união, amizade e pertencimento.',
    },
    {
      index: '02',
      title: 'Força de Engrenagem',
      detail:
        'Ninguém cresce sozinho. Cada amigo, cliente, colaborador e parceiro faz parte do movimento que mantém a marca girando.',
    },
    {
      index: '03',
      title: 'Construção Real',
      detail:
        'Nascemos há um ano a partir de um sonho compartilhado e seguimos evoluindo passo a passo, sem perder nossa essência.',
    },
    {
      index: '04',
      title: 'Gratidão a Quem Caminha Junto',
      detail:
        'Valorizamos acima de tudo as relações construídas no caminho e quem acredita na Unity Boys desde o começo.',
    },
  ],
  stats: [
    { value: '01', label: 'Ano de Caminhada' },
    { value: '10', label: 'Registros Reais' },
    { value: '01', label: 'Propósito em Comum' },
  ],
};

export const LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'plate-01',
    plateNumber: '01',
    title: 'White Season',
    dropLabel: 'Linha White Season',
    category: 'Conjuntos',
    image: '/assets/aistudio/2_32a2b342.jpeg',
    alt: 'Modelo caminhando na praia à noite com conjunto off-white UNITY BOYS White Season.',
    objectPosition: 'center 28%',
    row: 1,
    desktopSpanClass: 'md:col-span-4',
    desktopHeightClass: 'md:h-[440px] lg:h-[560px]',
    mobileHeightClass: 'h-[300px]',
    parallaxOffset: 28,
    summary:
      'Camiseta e bermuda em tom off-white com tipografia frontal UNITY BOYS White Season e brasão sutil no peito.',
    styleNote: 'Conjunto leve com assinatura frontal',
    colorway: 'Off-white / Grafite',
    fitNote: 'Modelagem ampla e confortável',
    highlights: [
      'Camiseta com brasão central e escrita White Season',
      'Bermuda coordenada com assinatura lateral',
      'Visual limpo pensado para momentos dentro e fora da cidade',
    ],
  },
  {
    id: 'plate-02',
    plateNumber: '02',
    title: 'Polo Texturizada',
    dropLabel: 'Essenciais Unity',
    category: 'Polos',
    image: '/assets/aistudio/8_23612bc5.jpeg',
    alt: 'Modelo usando polo branca texturizada com assinatura UNITY BOYS bordada no peito.',
    objectPosition: 'center 18%',
    row: 1,
    desktopSpanClass: 'md:col-start-7 md:col-span-6',
    desktopHeightClass: 'md:h-[480px] lg:h-[600px]',
    mobileHeightClass: 'h-[340px]',
    staggerClass: 'mt-16 md:mt-36 lg:mt-44',
    parallaxOffset: -36,
    summary:
      'Polo branca com textura discreta e assinatura UNITY BOYS no peito. Presença limpa e atemporal para qualquer ocasião.',
    styleNote: 'Clássico minimalista com identidade',
    colorway: 'Branco / Preto',
    fitNote: 'Corte alinhado com gola aberta',
    highlights: [
      'Trama texturizada de acabamento visual marcante',
      'Logo UNITY BOYS discreto na altura do peito',
      'Combina facilmente com alfaiataria leve ou jeans',
    ],
  },
  {
    id: 'plate-03',
    plateNumber: '03',
    title: 'Oversized Acid-Wash UB',
    dropLabel: 'Estampas Gráficas',
    category: 'Camisetas',
    image: '/assets/aistudio/3_d89b2fed.jpeg',
    alt: 'Modelo em estúdio usando camiseta oversized rosa estonada com estampa gráfica e corrente UB.',
    objectPosition: 'center 18%',
    row: 2,
    desktopSpanClass: 'md:col-start-2 md:col-span-5',
    desktopHeightClass: 'md:h-[400px] lg:h-[480px]',
    mobileHeightClass: 'h-[260px]',
    parallaxOffset: 34,
    summary:
      'Atitude streetwear com lavagem estonada em rosa e estampa central de impacto trazendo o monograma UB.',
    styleNote: 'Estampa autoral com presença urbana',
    colorway: 'Rosa estonado',
    fitNote: 'Oversized de ombro caído',
    highlights: [
      'Efeito marmorizado único na tonalidade rosa',
      'Ilustração frontal de destaque com corrente UB',
      'Pensada para ser o centro da produção',
    ],
  },
  {
    id: 'plate-04',
    plateNumber: '04',
    title: 'Estonada Grafite',
    dropLabel: 'Essenciais Unity',
    category: 'Camisetas',
    image: '/assets/aistudio/6_33112fde.jpeg',
    alt: 'Modelo caminhando junto ao mar vestindo camiseta cinza estonada e bermuda branca.',
    objectPosition: 'center 22%',
    row: 2,
    desktopSpanClass: 'md:col-start-9 md:col-span-4',
    desktopHeightClass: 'md:h-[420px] lg:h-[520px]',
    mobileHeightClass: 'h-[310px]',
    staggerClass: 'mt-16 md:mt-32 lg:mt-40',
    parallaxOffset: -28,
    summary:
      'Lavagem escura estonada com identidade discreta no peito. Equilíbrio direto entre streetwear e simplicidade.',
    styleNote: 'Base versátil do guarda-roupa Unity',
    colorway: 'Grafite estonado',
    fitNote: 'Caimento solto para uso diário',
    highlights: [
      'Acabamento lavado que destaca cada dobra',
      'Aplicação minimalista na lateral do peito',
      'Fácil de combinar com peças claras ou escuras',
    ],
  },
  {
    id: 'plate-05',
    plateNumber: '05',
    title: 'Conjunto Camisa Script',
    dropLabel: 'Linha White Season',
    category: 'Conjuntos',
    image: '/assets/aistudio/1_3d21cb45.jpeg',
    alt: 'Modelo sorrindo em ambiente noturno usando camisa branca de botões e bermuda com script Unity Boys.',
    objectPosition: 'center 18%',
    row: 3,
    desktopSpanClass: 'md:col-span-5',
    desktopHeightClass: 'md:h-[520px] lg:h-[700px]',
    mobileHeightClass: 'h-[360px]',
    parallaxOffset: 40,
    summary:
      'Camisa de manga curta abotoada em conjunto com bermuda clara trazendo a assinatura Unity Boys em script.',
    styleNote: 'Leveza para encontros e noites de verão',
    colorway: 'Branco / Off-white',
    fitNote: 'Silhueta descontraída de conjunto',
    highlights: [
      'Gola aberta de visual leve e contemporâneo',
      'Assinatura Unity Boys em cursiva na bermuda',
      'Proposta limpa que valoriza o conjunto inteiro',
    ],
  },
  {
    id: 'plate-06',
    plateNumber: '06',
    title: 'Preta Logo Color',
    dropLabel: 'Identidade Central',
    category: 'Camisetas',
    image: '/assets/aistudio/5_c92fc3e2.jpeg',
    alt: 'Retrato de modelo usando camiseta preta com o logo colorido UNITY BOYS no peito.',
    objectPosition: 'center 16%',
    row: 3,
    desktopSpanClass: 'md:col-start-8 md:col-span-5',
    desktopHeightClass: 'md:h-[560px] lg:h-[760px]',
    mobileHeightClass: 'h-[320px]',
    staggerClass: 'mt-16 md:mt-40 lg:mt-48',
    parallaxOffset: -42,
    summary:
      'O contraste direto entre a base preta e o logo colorido UNITY BOYS no peito. Essência pura da marca em uma peça.',
    styleNote: 'Símbolo direto da comunidade',
    colorway: 'Preto / Logo multicor',
    fitNote: 'Caimento estruturado de gola fechada',
    highlights: [
      'Logo UNITY BOYS em cores contrastantes',
      'Base preta fácil de levar para qualquer lugar',
      'Peça que traduz o nome da marca à primeira vista',
    ],
  },
  {
    id: 'plate-07',
    plateNumber: '07',
    title: 'Regata Unity Brasil',
    dropLabel: 'Linha Brasil',
    category: 'Linha Brasil',
    image: '/assets/aistudio/9_243bf8f4.jpeg',
    alt: 'Modelo sorrindo diante de mural de grafite UNITY usando regata amarela e azul marinho.',
    objectPosition: 'center 18%',
    row: 4,
    desktopSpanClass: 'md:col-span-6',
    desktopHeightClass: 'md:h-[420px] lg:h-[560px]',
    mobileHeightClass: 'h-[300px]',
    parallaxOffset: 24,
    summary:
      'Regata amarela com recortes marinho, brasão UB e tipografia UNITY. Homenagem vibrante às nossas raízes e à energia da rua.',
    styleNote: 'Energia brasileira e cultura de rua',
    colorway: 'Amarelo / Marinho',
    fitNote: 'Regata ampla com ombros marcados',
    highlights: [
      'Faixas laterais contrastantes em azul marinho',
      'Brasão no peito acompanhado do nome UNITY',
      'Registrada diante do mural Unity Boys',
    ],
  },
  {
    id: 'plate-08',
    plateNumber: '08',
    title: 'Cropped Unity Marinho',
    dropLabel: 'Linha Brasil',
    category: 'Linha Brasil',
    image: '/assets/aistudio/10_75b97584.jpeg',
    alt: 'Modelo usando camiseta cropped azul marinho com brasão UB e escrita UNITY diante de grafite UNITY BOYS.',
    objectPosition: 'center 16%',
    row: 4,
    desktopSpanClass: 'md:col-start-9 md:col-span-4',
    desktopHeightClass: 'md:h-[500px] lg:h-[680px]',
    mobileHeightClass: 'h-[360px]',
    staggerClass: 'mt-16 md:mt-36 lg:mt-44',
    parallaxOffset: -36,
    summary:
      'Modelagem cropped em azul marinho com o escudo UB e assinatura UNITY no centro. A marca feita para todo mundo que veste o propósito.',
    styleNote: 'Representatividade e atitude na rua',
    colorway: 'Azul marinho / Branco',
    fitNote: 'Ajuste cropped de manga curta',
    highlights: [
      'Escudo UB com estrelas e assinatura UNITY central',
      'Detalhes brancos discretos nos ombros',
      'Comunidade plural que constrói a marca junta',
    ],
  },
  {
    id: 'plate-09',
    plateNumber: '09',
    title: 'Rosa Costa',
    dropLabel: 'Essenciais Unity',
    category: 'Camisetas',
    image: '/assets/aistudio/7_e49e371d.jpeg',
    alt: 'Modelo sentado em mirante costeiro usando camiseta rosa clara e bermuda branca.',
    objectPosition: 'center 28%',
    row: 5,
    desktopSpanClass: 'md:col-span-12',
    desktopHeightClass: 'md:h-[72svh] lg:h-[84svh] md:min-h-[540px]',
    mobileHeightClass: 'h-[320px]',
    parallaxOffset: 20,
    summary:
      'Leveza de cor e corte limpo para encerrar a sequência de registros da Unity Boys. Vista a unidade em qualquer cenário.',
    styleNote: 'Fechamento leve da galeria',
    colorway: 'Rosa claro',
    fitNote: 'Modelagem ampla e descontraída',
    highlights: [
      'Tonalidade suave que se destaca sob luz natural',
      'Identidade minimalista no peito',
      'Equilíbrio entre conforto e presença visual',
    ],
  },
];

export const COMMUNITY_PILLARS: CommunityPillar[] = [
  {
    id: 'pillar-amigos',
    label: 'União & Propósito',
    period: 'Desde o primeiro dia',
    title: 'Começou Entre Amigos',
    quote:
      '“Nenhuma trajetória é construída individualmente, assim como uma engrenagem.”',
    overview:
      'A Unity Boys nasceu da vontade compartilhada de construir algo real entre amigos. Cada ideia discutida, cada escolha e cada passo dado juntos moldaram a identidade que hoje aparece nas peças e nos encontros.',
    principles: [
      'Respeito à contribuição de cada pessoa',
      'Propósito acima de vaidade individual',
      'Identidade construída com verdade',
    ],
    tags: [
      { value: '01', label: 'Sonho' },
      { value: '01', label: 'Propósito' },
      { value: '100%', label: 'União' },
    ],
  },
  {
    id: 'pillar-parcerias',
    label: 'Parcerias & Construção',
    period: 'Em movimento',
    title: 'Crescer Junto Com Quem Soma',
    quote:
      '“Cada parceria e cada colaborador são fundamentais para desenvolver algo maior.”',
    overview:
      'Ao longo desse primeiro ano, a caminhada ganhou força com pessoas e projetos que acreditaram na nossa visão. Cada colaboração abriu portas e levou a Unity Boys a lugares que no início nem imaginávamos.',
    principles: [
      'Troca aberta com artistas, fotógrafos e criadores',
      'Construção de relações duradouras',
      'Crescimento compartilhado com quem apoia',
    ],
    tags: [
      { value: 'Collab', label: 'Aberta' },
      { value: 'Rede', label: 'Criativa' },
      { value: 'Juntos', label: 'Sempre' },
    ],
  },
  {
    id: 'pillar-comunidade',
    label: 'Clientes & Comunidade',
    period: 'Somos Unity',
    title: 'O Maior Valor São As Pessoas',
    quote:
      '“Obrigado por fazerem parte da Unity Boys. Essa conquista é nossa.”',
    image: '/assets/aistudio/10_75b97584.jpeg',
    alt: 'Modelo usando camiseta cropped azul marinho com brasão UB e escrita UNITY em frente ao grafite da marca.',
    objectPosition: 'center 16%',
    overview:
      'Mais do que vestir camisetas, quem escolhe a Unity Boys ajuda a manter viva uma ideia. A cada cliente, amigo e apoiador que confia no nosso trabalho, nossa sincera gratidão por construir essa história lado a lado.',
    principles: [
      'Cada cliente faz parte da nossa trajetória',
      'Presença real nas ruas e nos encontros',
      'Comunidade feita de pertencimento e gratidão',
    ],
    tags: [
      { value: '01', label: 'Ano' },
      { value: 'UB', label: 'Comunidade' },
      { value: 'Nossa', label: 'Conquista' },
    ],
  },
];

export const STACKED_FOOTER_PHOTOS: StackedPhoto[] = [
  {
    id: 'stack-1',
    src: '/assets/aistudio/9_243bf8f4.jpeg',
    alt: 'Modelo em frente ao mural colorido UNITY usando regata amarela e azul marinho.',
    rotate: 0,
    zIndex: 3,
    objectPosition: 'center 18%',
    caption: 'Linha Brasil — Registro 01',
  },
  {
    id: 'stack-2',
    src: '/assets/aistudio/1_3d21cb45.jpeg',
    alt: 'Modelo sorrindo à noite usando conjunto de camisa branca e bermuda Unity Boys.',
    rotate: -5,
    zIndex: 2,
    objectPosition: 'center 18%',
    caption: 'White Season — Registro 02',
  },
  {
    id: 'stack-3',
    src: '/assets/aistudio/10_75b97584.jpeg',
    alt: 'Modelo em frente ao grafite UNITY BOYS usando camiseta cropped azul marinho.',
    rotate: 5,
    zIndex: 1,
    objectPosition: 'center 16%',
    caption: 'Somos Unity — Registro 03',
  },
];
