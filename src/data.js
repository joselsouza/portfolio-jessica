// Todo o conteúdo do site fica aqui: para atualizar textos, matérias ou datas,
// basta editar este arquivo.

export const profile = {
  name: 'JÉSSICA SOUZA',
  role: 'Jornalista',
  photo: '/jessica.jpg',
  phone: '(24) 99838-9342',
  phoneHref: 'tel:+5524998389342',
  email: 'jessicasouzap2001@gmail.com',
  emailAlt: 'jornalismojessicasouza@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jessica-souza2001/',
  bio: 'Jornalista formada pela Universidade Veiga de Almeida, com experiência em veículos como O Globo, Band e Canal Futura. Possuo inglês fluente, domínio de técnicas avançadas de investigação digital, produção e redação de reportagens e estratégias de SEO. Integrei a primeira turma de treinamento em Agro do Valor Econômico, em 2025. Meus interesses percorrem o jornalismo cultural, internacional, político e o hard news.',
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

const og = (path) => `https://oglobo.globo.com/fotogalerias/noticia/${path}.ghtml`
const gp = (id) => `https://globoplay.globo.com/v/${id}/?s=0s`

// highlight: true -> aparece em vermelho (destaque no Globo.com)
export const projects = [
  {
    id: 'globo',
    name: 'O GLOBO',
    color: 'rgb(37, 64, 222)',
    highlightNote: true,
    items: [
      { title: "'R$ 900 mil no pix': confira fotos da casa de Bolsonaro em Angra antes e depois da reforma", url: og('2024/12/05/casa-do-bolsonaro-veja-fotos-do-imovel-antes-e-depois-das-mudancas-de-r-900-mil') },
      { title: '2024 em fotos: as guerras e conflitos ao redor do mundo', url: og('2024/12/30/2024-em-fotos-as-guerras-e-conflitos-ao-redor-do-mundo') },
      { title: 'O surgimento do sorriso: por que fotos antigas são tão sérias?', url: og('2023/12/29/o-surgimento-do-sorriso-por-que-fotos-antigas-sao-tao-serias'), highlight: true },
      { title: '40 corpos com sinais de tortura são encontrados na Síria; famílias fazem reconhecimento', url: og('2024/12/10/familias-procuram-por-entes-desaparecidos-apos-a-descoberta-de-40-corpos-com-sinais-de-tortura-na-siria') },
      { title: 'Calendário de 2024 será igual ao de 1996: relembre os momentos que marcaram aquele ano', url: og('2023/12/29/calendario-de-2024-sera-igual-ao-de-1996-relembre-os-momentos-que-marcaram-aquele-ano'), highlight: true },
      { title: 'Em meio ao rígido código de vestimenta, estilistas iranianas tentam levar cores às roupas', url: og('2024/01/26/em-meio-ao-rigido-codigo-de-vestimenta-estilistas-iranianas-tentam-levar-cores-as-roupas') },
      { title: 'Iemanjá no imaginário carnavalesco: as primeiras representações do orixá nos desfiles cariocas', url: 'https://oglobo.globo.com/fotogalerias/especial/iemanja-no-imaginario-carnavalesco-as-primeiras-representacoes-do-orixa-nos-desfiles.ghtml' },
      { title: 'O relato de um fotógrafo que capturou os ataques de 8 de janeiro', url: 'https://oglobo.globo.com/blogs/voce-viu-essa-foto/coluna/2025/01/o-relato-de-um-fotografo-que-capturou-os-ataques-de-8-de-janeiro.ghtml' },
      { title: 'Antes e depois da catedral de Notre Dame surpreende pela preservação: confira', url: og('2024/11/29/antes-e-depois-da-catedral-de-notre-dame-surpreende-pela-preservacao-confira') },
      { title: 'M8: fotos impressionantes do Dia Internacional das Mulheres ao redor do mundo', url: og('2024/03/08/m8-veja-fotos-do-dia-internacional-das-mulheres-ao-redor-do-mundo') },
      { title: 'Entenda como escola no deserto indiano suporta calor extremo', url: og('2023/12/12/entenda-como-escola-no-deserto-indiano-se-mantem-fresca-no-calor-extremo'), highlight: true },
      { title: 'Confira as 15 cidades melhores avaliadas em arte e cultura do mundo', url: og('2023/12/06/confira-as-15-cidades-melhores-avaliadas-em-arte-e-cultura-do-mundo') },
      { title: 'Entenda por que as praias da Espanha estão tomadas por plástico', url: og('2024/01/12/entenda-por-que-as-praias-da-espanha-estao-tomadas-por-plastico') },
      { title: 'Descubra a origem do Réveillon em Copacabana e os primeiros shows da virada', url: og('2024/12/29/descubra-a-origem-do-reveillon-em-copacabana-e-os-primeiros-shows-da-virada') },
      { title: 'Rio extinto: conheça praias da cidade que desapareceram', url: og('2023/12/19/rio-extinto-conheca-praias-da-cidade-que-desapareceram') },
      { title: 'Bar oráculo: estabelecimento em Paris faz sua própria eleição americana e errou o resultado apenas 3 vezes em 100 anos', url: og('2024/11/06/eleicoes-americanas-em-paris-bar-errou-o-resultado-apenas-3-vezes-em-uma-decada') },
      { title: "'Cemitério de baleias' expõe consequência da caça e vence prêmio fotográfico: veja classificados", url: og('2024/02/20/cemiterio-de-baleias-vence-premio-de-foto-subaquatica-confira-classificados'), highlight: true },
      { title: 'De zonas de guerra a oásis de tranquilidade: jovens acampam no deserto iraquiano', url: og('2024/03/05/de-zonas-de-guerra-a-oasis-de-tranquilidade-jovens-acampam-no-deserto-iraquiano'), highlight: true },
      { title: 'Livro dos Recordes: conheça o maior bloco de Carnaval do mundo', url: og('2024/02/07/livro-dos-recordes-conheca-o-maior-bloco-de-carnaval-do-mundo') },
      { title: 'Dois anos de guerra: veja antes e depois da Ucrânia em fotos surpreendentes', url: og('2024/02/23/dois-anos-de-guerra-veja-antes-e-depois-da-ucrania-em-fotos-surpreendentes'), highlight: true },
      { title: '459 anos: a evolução do Rio em cartões postais', url: og('2024/03/01/459-anos-a-evolucao-do-rio-registrada-em-cartoes-postais') },
      { title: 'As primeiras fotos de pets da história: confira', url: og('2024/02/29/amor-antigo-as-primeiras-fotografias-de-pets-da-historia'), highlight: true },
      { title: 'Grécia faz 300 mil descobertas arqueológicas durante construção de estação de metrô', url: og('2024/12/06/embarque-na-historia-grecia-faz-300-mil-descobertas-arqueologicas-durante-construcao-de-estacao-de-metro') },
      { title: 'De fiscais do Sarney a tabelamento de preços: há 38 anos, Plano Cruzado era lançado; relembre em fotos', url: og('2024/02/28/com-fiscais-do-sarney-e-tabelamento-de-precos-ha-38-anos-plano-cruzado-era-lancado-veja-fotos') },
      { title: 'No espaço: Nasa divulga as melhores imagens do ano da Estação Espacial', url: og('2024/12/12/dentro-da-estacao-espacial-nasa-divulga-as-melhores-imagens-do-ano') },
      { title: '7 paisagens extintas devido às mudanças climáticas', url: og('2023/12/11/7-paisagens-extintas-devido-as-mudancas-climaticas') },
      { title: 'Inspirado em "Onde está Wally", pôster oficial das Olimpíadas de Paris é divulgado', url: og('2024/03/04/poster-oficial-das-olimpiadas-de-paris-2024-e-divulgado') },
      { title: 'As fotos do reino animal mais divertidas do ano: veja', url: og('2023/12/27/as-fotos-do-reino-animal-mais-divertidas-do-ano-veja'), highlight: true },
    ],
  },
  {
    id: 'futura',
    name: 'Canal Futura',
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
    ],
  },
  {
    id: 'extra',
    name: 'Jornal Extra',
    color: 'rgb(214, 84, 0)',
    items: [
      { title: 'Febre das figurinhas movimenta milhões às vésperas da Copa de 2026', url: 'https://extra.globo.com/economia/noticia/2026/05/febre-das-figurinhas-movimenta-milhoes-as-vesperas-da-copa-de-2026.ghtml' },
      { title: 'Sem certidão e sem direitos: veja como solicitar a 2ª via gratuita do documento obrigatório para emitir a CIN', url: 'https://extra.globo.com/economia/noticia/2026/07/sem-certidao-e-sem-direitos-veja-como-solicitar-a-2a-via-gratuita-do-documento-obrigatorio-para-emitir-a-cin.ghtml' },
      // TODO: colar o link da matéria abaixo (não foi encontrado na busca do Extra)
      { title: 'Vale-alimentação é o benefício mais desejado pelos trabalhadores, mas não cobre o mês inteiro', url: null },
    ],
  },
  {
    id: 'band',
    name: 'BandNews FM Rio',
    color: 'rgb(139, 0, 0)',
    items: [{ title: 'Minha página no site da Band', url: 'https://www.band.com.br/autor/jessica-souza-sob-supervisao' }],
  },
]
