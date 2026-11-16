// Todo o conteúdo do site fica aqui: para atualizar textos, matérias ou datas,
// basta editar este arquivo.

export const profile = {
  name: 'JÉSSICA SOUZA',
  displayName: 'Jéssica Souza',
  role: 'Jornalista',
  photo: '/jessica.jpg',
  phone: '(24) 99838-9342',
  phoneHref: 'tel:+5524998389342',
  email: 'jessicasouzap2001@gmail.com',
  emailAlt: 'jornalismojessicasouza@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jessica-souza2001/',
  bio: 'Jornalista e pós-graduanda em Economia, Investimentos e Banking pela USP, com inglês avançado e experiência profissional em O Globo, BandNews FM e Canal Futura. Também colaborou com a editoria de Economia do Jornal Extra. Pesquisadora voluntária do Atlas da Notícia (2025) e integrante da primeira turma do treinamento em Agronegócio do Valor Econômico.',
  mtb: 'MTb: 0045646/RJ',
}

// Experiência (conforme o LinkedIn). O Globo reúne as três passagens.
export const experiences = [
  {
    title: 'Repórter temporária - O Globo',
    periods: ['03/2026 - 07/2026', '11/2024 - 02/2025', '11/2023 - 03/2024'],
    bullets: [
      'Produção e redação de reportagens para O Globo e para Economia do jornal Extra',
      'Apuração e sugestão de pautas',
      'Criação e edição de fotogalerias',
      'Otimização de conteúdos com técnicas de SEO',
      'Monitoramento e análise do desempenho e do engajamento das publicações',
      'Backstage, CHP, Google Trends, Marfeel',
    ],
  },
  {
    title: 'Estágio em produção - Canal Futura',
    periods: ['03/2025 - 03/2026'],
    bullets: [
      'Produção de reportagens',
      'Entrevistas no estúdio e externas',
      'Cobertura de eventos',
      'Desenvolvimento de roteiros de reportagens',
    ],
  },
  {
    title: 'Estagiária de jornalismo - BandNews FM',
    periods: ['09/2024 - 11/2024'],
    bullets: [
      'Apuração e redação de matérias sobre o Rio de Janeiro',
      'Entradas ao vivo na programação local',
      'Edição de áudios',
      'Publicações nas redes sociais Instagram, Twitter e Threads',
    ],
  },
]

export const education = [
  {
    school: 'MBA USP/Esalq (2026 - 2028)',
    course: 'Pós-graduação Lato Sensu - MBA, Economia, Investimentos e Banking',
  },
  { school: 'Universidade Veiga de Almeida (2025)', course: 'Bacharelado em Jornalismo' },
  { school: 'Valor Econômico (2025)', course: 'Jornada Valor de Jornalismo em Agro' },
  { school: 'Estadão (2025)', course: 'Semana de Jornalismo Gastronômico' },
  { school: 'AFP (Agence France-Presse) e Google (2024)', course: 'Técnicas de Investigação Digital - Iniciante' },
]

const extra = (path) => `https://extra.globo.com/economia/noticia/${path}.ghtml`
const og = (path) => `https://oglobo.globo.com/${path}.ghtml`
const blog = (path) => og(`blogs/voce-viu-essa-foto/noticia/${path}`)
const foto = (path) => og(`fotogalerias/noticia/${path}`)
const gp = (id) => `https://globoplay.globo.com/v/${id}/?s=0s`

// subtitle: aparece logo abaixo do título do tópico
// highlight: true -> aparece em vermelho (destaque no Globo.com)
export const projects = [
  {
    id: 'extra',
    name: 'JORNAL EXTRA',
    subtitle: 'Economia',
    color: 'rgb(214, 84, 0)',
    items: [
      { title: 'Vale-alimentação é o benefício mais desejado pelos trabalhadores, mas não cobre o mês inteiro', url: extra('2026/06/vale-alimentacao-e-o-beneficio-mais-desejado-pelos-trabalhadores-mas-nao-cobre-o-mes-inteiro') },
      { title: 'Sem certidão e sem direitos: veja como solicitar a 2ª via gratuita do documento obrigatório para emitir a CIN', url: extra('2026/07/sem-certidao-e-sem-direitos-veja-como-solicitar-a-2a-via-gratuita-do-documento-obrigatorio-para-emitir-a-cin') },
      { title: 'Febre das figurinhas movimenta milhões às vésperas da Copa de 2026', url: extra('2026/05/febre-das-figurinhas-movimenta-milhoes-as-vesperas-da-copa-de-2026') },
      { title: 'Carreira: Síndrome do Impostor leva pessoas a atribuírem o sucesso à sorte. Entenda', url: extra('2026/06/carreira-sindrome-do-impostor-leva-pessoas-a-atribuirem-o-sucesso-a-sorte-entenda') },
      { title: 'Confira os segredos para manter uma empresa familiar e evitar erros comuns', url: extra('2026/05/confira-os-segredos-para-manter-uma-empresa-familiar-e-evitar-erros-comuns') },
      { title: 'Desigualdade: presença feminina cresce nas empresas, mas mulheres ainda ganham 21,3% a menos', url: extra('2026/04/desigualdade-presenca-feminina-cresce-nas-empresas-mas-mulheres-ainda-ganham-213percent-a-menos') },
      { title: 'Mercado paralelo cresce e espalha figurinhas falsas da Copa pelo país: saiba como não cair na armadilha', url: extra('2026/05/mercado-paralelo-cresce-e-espalha-figurinhas-falsas-da-copa-pelo-pais-saiba-como-nao-cair-na-armadilha') },
      { title: 'Para economizar: confira os programas de benefícios dos principais supermercados do Rio e como fazer parte', url: extra('2026/06/para-economizar-confira-os-programas-de-beneficios-dos-principais-supermercados-do-rio-e-como-fazer-parte') },
      { title: "'Efeito Copa' deve gerar até 200 mil vagas temporárias no país. Saiba como procurar e dicas para uma possível efetivação", url: extra('2026/05/efeito-copa-deve-gerar-ate-200-mil-vagas-temporarias-no-pais-saiba-como-procurar-e-dicas-para-uma-possivel-efetivacao') },
      { title: 'Bares podem cobrar para assistir aos jogos da Copa? Saiba o que é permitido e o que é proibido', url: extra('2026/07/bares-podem-cobrar-para-assistir-aos-jogos-da-copa-saiba-o-que-e-permitido-e-o-que-e-proibido') },
      { title: 'Casal de idosos ensina público da mesma faixa etária a ter autonomia digital', url: extra('2026/05/casal-de-idosos-ensina-publico-da-mesma-faixa-etaria-a-ter-autonomia-digital') },
      { title: 'Casal de idosos ensina os 60+ a se aventurarem no mundo digital e faz sucesso nas redes', url: 'https://revistapegn.globo.com/redes-sociais/noticia/2026/05/casal-de-idosos-ensina-os-60-a-se-aventurarem-no-mundo-digital-e-faz-sucesso-nas-redes.ghtml' },
      { title: 'Portabilidade e carência: o que fazer antes de trocar de plano de saúde', url: extra('2026/06/portabilidade-e-carencia-o-que-fazer-antes-de-trocar-de-plano-de-saude') },
      { title: 'Shakira no Rio: marcas sorteiam VIP, lançam roupas e dão descontos até para aproveitar de casa. Confira', url: extra('2026/04/shakira-no-rio-marcas-sorteiam-vip-lancam-roupas-e-oferecem-descontos-ate-para-aproveitar-de-casa-confira') },
      { title: 'Renda extra: brasileiros fazem vendas por comissão nas suas redes sociais; veja como aderir', url: extra('2026/05/renda-extra-brasileiros-fazem-vendas-por-comissao-nas-suas-redes-sociais-veja-como-aderir') },
      { title: 'Copa do Mundo: vai assistir ao jogo do Brasil no trabalho? Confira as regras a serem seguidas', url: extra('2026/06/copa-do-mundo-vai-assistir-ao-jogo-do-brasil-no-trabalho-confira-as-regras-a-serem-seguidas') },
      { title: 'Coca-Cola assume prejuízo após onda de roubos de rótulos com figurinhas da Copa', url: extra('2026/06/coca-cola-assume-prejuizo-apos-onda-de-roubos-de-rotulos-com-figurinhas-da-copa') },
      { title: 'Cobranças de condomínio em cartórios disparam 569% em 2025. Entenda os motivos', url: extra('2026/06/cobrancas-de-condominio-em-cartorios-disparam-569percent-em-2025-entenda-os-motivos') },
    ],
  },
  {
    id: 'globo-videos',
    name: 'O GLOBO',
    subtitle: 'Vídeos para as redes',
    color: 'rgb(37, 64, 222)',
    items: [
      { title: 'ARTEMIS II', url: 'https://www.instagram.com/p/DW7T4TCAHP9/' },
      { title: 'ACERVO DE AFETOS', url: 'https://www.instagram.com/p/DYk57uQkYSl/' },
    ],
  },
  {
    id: 'globo',
    name: 'O GLOBO',
    subtitle: 'Economia e blog',
    color: 'rgb(37, 64, 222)',
    highlightNote: true,
    items: [
      { title: 'Move Brasil: confira as condições para entregadores financiarem motos ou bicicletas. Veja perguntas e respostas', url: og('economia/noticia/2026/06/22/move-brasil-confira-as-condicoes-para-entregadores-financiarem-motos-ou-bicicletas-veja-perguntas-e-respostas') },
      { title: 'Casal de idosos ensina os 60+ a se aventurarem no mundo digital e faz sucesso nas redes', url: og('economia/noticia/2026/05/17/casal-de-idosos-ensina-os-60-a-se-aventurarem-no-mundo-digital-e-faz-sucesso-nas-redes') },
      { title: 'O registro do fotógrafo brasileiro que virou música e conquistou um Leão de Ouro em Cannes', url: blog('2026/07/01/o-registro-do-fotografo-brasileiro-que-virou-musica-e-conquistou-um-leao-de-ouro-em-cannes') },
      { title: 'Fotografar a televisão é válido? Formato viralizou na web e chegou aos perfis das seleções', url: blog('2026/07/08/fotografar-a-televisao-e-valido-formato-viralizou-na-web-e-chegou-nos-perfis-das-selecoes') },
      { title: '"Ele não lembra de absolutamente nada": Filha de fotojornalista tenta recuperar a memória do pai mostrando imagens do acervo dele', url: blog('2026/05/14/ele-nao-lembra-de-absolutamente-nada-filha-de-fotojornalista-tenta-recuperar-a-memoria-do-pai-mostrando-imagens-do-acervo-dele') },
      { title: 'Os registros de Jaguaré horas depois da explosão', url: blog('2026/05/13/os-registros-de-quem-esteve-em-jaguare-horas-depois-da-explosao') },
      { title: 'A presença da ausência: fotógrafo expõe a falta dos desaparecidos pela Ditadura Militar da Argentina', url: blog('2026/03/25/a-presenca-da-ausencia-fotografo-expoe-a-falta-dos-desaparecidos-pela-ditadura-militar-da-argentina') },
      { title: 'A fragilidade da inocência em meio ao confronto; relembre', url: blog('2026/04/02/a-fragilidade-da-inocencia-em-meio-ao-confronto-relembre') },
      { title: "'R$ 900 mil no pix': confira fotos da casa de Bolsonaro em Angra antes e depois da reforma", url: foto('2024/12/05/casa-do-bolsonaro-veja-fotos-do-imovel-antes-e-depois-das-mudancas-de-r-900-mil') },
      { title: '40 corpos com sinais de tortura são encontrados na Síria; famílias fazem reconhecimento', url: foto('2024/12/10/familias-procuram-por-entes-desaparecidos-apos-a-descoberta-de-40-corpos-com-sinais-de-tortura-na-siria') },
      { title: 'Calendário de 2024 será igual ao de 1996: relembre os momentos que marcaram aquele ano', url: foto('2023/12/29/calendario-de-2024-sera-igual-ao-de-1996-relembre-os-momentos-que-marcaram-aquele-ano'), highlight: true },
      { title: 'Iemanjá no imaginário carnavalesco: as primeiras representações do orixá nos desfiles cariocas', url: og('fotogalerias/especial/iemanja-no-imaginario-carnavalesco-as-primeiras-representacoes-do-orixa-nos-desfiles') },
      { title: 'O relato de um fotógrafo que capturou os ataques de 8 de janeiro', url: og('blogs/voce-viu-essa-foto/coluna/2025/01/o-relato-de-um-fotografo-que-capturou-os-ataques-de-8-de-janeiro') },
      { title: 'Entenda como escola no deserto indiano suporta calor extremo', url: foto('2023/12/12/entenda-como-escola-no-deserto-indiano-se-mantem-fresca-no-calor-extremo'), highlight: true },
      { title: 'Entenda por que as praias da Espanha estão tomadas por plástico', url: foto('2024/01/12/entenda-por-que-as-praias-da-espanha-estao-tomadas-por-plastico') },
      { title: 'Descubra a origem do Réveillon em Copacabana e os primeiros shows da virada', url: foto('2024/12/29/descubra-a-origem-do-reveillon-em-copacabana-e-os-primeiros-shows-da-virada') },
      { title: 'Dois anos de guerra: veja antes e depois da Ucrânia em fotos surpreendentes', url: foto('2024/02/23/dois-anos-de-guerra-veja-antes-e-depois-da-ucrania-em-fotos-surpreendentes'), highlight: true },
    ],
  },
  {
    id: 'futura',
    name: 'CANAL FUTURA',
    subtitle: 'Disponível no Globoplay',
    color: 'rgb(19, 84, 84)',
    items: [
      { title: 'Ópera do Meio-Dia', url: gp(13665132) },
      { title: 'Peça: Haddad e Borghi', url: gp(13692387) },
      { title: 'Peça: Djavan - Vidas para contar', url: gp(13713752) },
      { title: 'Livro: Lulli - A gata aventureira (Míriam Leitão)', url: gp(13831451) },
      { title: 'Perfil: Márcia Rachid', url: gp(13850130) },
      { title: 'Cotas Trans', url: gp(13900732) },
      { title: 'Exposição: Cláudia Andujar + Desvendando o TDAH', url: gp(13968901) },
      { title: 'Prepara Nem', url: gp(14045804) },
      { title: 'Competições Senac', url: gp(14103972) },
      { title: 'Cobertura: Prêmio Jabuti', url: gp(14122652) },
      { title: 'Exposição: Flávio Cerqueira', url: gp(14122652) },
      { title: 'Ação Social pela Música no Brasil', url: gp(14405299) },
      { title: 'OSJ Chiquinha Gonzaga', url: gp(14533822) },
    ],
  },
  {
    id: 'band',
    name: 'BandNews FM Rio',
    color: 'rgb(139, 0, 0)',
    items: [{ title: 'Minha página no site da Band', url: 'https://www.band.com.br/autor/jessica-souza-sob-supervisao' }],
  },
]
