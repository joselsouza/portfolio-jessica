// Todo o conteúdo do site fica aqui: para atualizar textos, matérias ou datas,
// basta editar este arquivo.

export const profile = {
  name: 'JÉSSICA SOUZA',
  displayName: 'Jéssica Souza',
  role: 'Jornalista',
  photo: '/jessica.jpg',
  phone: '(24) 99838-9342',
  phoneHref: 'https://wa.me/5524998389342', // WhatsApp sem mensagem pré-preenchida
  email: 'jornalismojessicasouza@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jessica-souza2001/',
  bio: 'Jornalista e pós-graduanda em Economia, Investimentos e Banking pela USP, com inglês avançado e experiência profissional em O Globo, BandNews FM e Canal Futura. Também colaborou com a editoria de Economia do Jornal Extra. Pesquisadora voluntária do Atlas da Notícia (2025) e integrante da primeira turma do treinamento em Agronegócio do Valor Econômico.',
  mtb: 'MTb: 0045646/RJ',
}

// Atividades de produção do Canal Futura (valem para o estágio e para o freelancer)
const futuraBullets = [
  'Produção de reportagens',
  'Entrevistas no estúdio e externas',
  'Cobertura de eventos',
  'Elaboração de roteiros e acompanhamento das etapas de edição',
]

// Experiência (conforme o LinkedIn), da mais recente para a mais antiga.
// O Globo reúne as três passagens.
export const experiences = [
  {
    title: 'Freelancer - Canal Futura',
    periods: ['11/2026 - 12/2026'],
    bullets: futuraBullets,
  },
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
    bullets: futuraBullets,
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

// As matérias ficam em src/materias.js
