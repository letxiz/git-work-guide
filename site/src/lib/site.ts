const enderecoDaVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const site = {
  nome: 'Git Work Guide',
  descricao: 'Aprenda Git jogando: três expedições com um terminal de verdade, em português e do zero.',
  url: process.env.SITE_URL ?? (enderecoDaVercel ? `https://${enderecoDaVercel}` : 'http://localhost:3000'),
  repositorio: 'https://github.com/letxiz/git-work-guide',
  autora: { nome: 'Leticia Alves', url: 'https://github.com/letxiz' }
}
