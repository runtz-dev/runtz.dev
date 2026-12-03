import type { Locale } from './i18n';

export type RoadmapCopy = {
  metadata: { title: string; description: string };
  eyebrow: string;
  title: string;
  body: string;
  timelineLabel: string;
  status: { completed: string; running: string; testing: string; preparing: string; pending: string };
  milestones: {
    date?: string;
    title: string;
    emphasizedTitle?: string;
    status: 'completed' | 'running' | 'testing' | 'preparing' | 'pending';
  }[];
};

export const roadmapCopy: Record<Locale, RoadmapCopy> = {
  en: {
    metadata: {
      title: 'Our Roadmap',
      description:
        'Start using runtz today to strengthen your security workflow and stay ahead as every new capability ships.',
    },
    eyebrow: '1.0.0 - JAN 2027',
    title: 'Our Roadmap',
    body: 'Thanks to our early users for helping refine the Release Candidate. Start using Runtz today and be part of what comes next.',
    timelineLabel: 'Runtz product roadmap',
    status: { completed: 'Completed', running: 'Running', testing: 'Testing', preparing: 'Launch prep', pending: 'Pending' },
    milestones: [
      { title: 'Project Initialized', status: 'completed' },
      { title: 'First Release Candidate Version', status: 'completed' },
      { title: 'First GitHub Star', status: 'completed' },
      { title: 'First Client', status: 'completed' },
      { title: 'Cloud Scanning', status: 'completed' },
      { title: 'Polish 1.0.0 Release Candidate', status: 'running' },
      { date: 'Jan 2027', title: 'Launch', emphasizedTitle: '1.0.0 Version', status: 'preparing' },
      { date: 'Jan 2027', title: 'Launch DAST', status: 'pending' },
    ],
  },
  'pt-br': {
    metadata: {
      title: 'Nosso roadmap',
      description:
        'Comece a usar o runtz hoje, fortaleça seu fluxo de segurança e acompanhe cada nova funcionalidade.',
    },
    eyebrow: '1.0.0 - JAN. 2027',
    title: 'Nosso roadmap',
    body: 'Obrigado aos nossos primeiros usuários por ajudarem a refinar a Release Candidate. Comece a usar a Runtz hoje e faça parte do que vem a seguir.',
    timelineLabel: 'Roadmap do produto Runtz',
    status: { completed: 'Concluído', running: 'Em andamento', testing: 'Em testes', preparing: 'Preparação para o lançamento', pending: 'Pendente' },
    milestones: [
      { title: 'Projeto iniciado', status: 'completed' },
      { title: 'Primeira versão Release Candidate', status: 'completed' },
      { title: 'Primeira estrela no GitHub', status: 'completed' },
      { title: 'Primeiro cliente', status: 'completed' },
      { title: 'Scan de cloud', status: 'completed' },
      { title: 'Refinamento da Release Candidate 1.0.0', status: 'running' },
      { date: 'Jan. 2027', title: 'Lançamento', emphasizedTitle: 'da versão 1.0.0', status: 'preparing' },
      { date: 'Jan. 2027', title: 'Lançamento do DAST', status: 'pending' },
    ],
  },
  es: {
    metadata: {
      title: 'Nuestro roadmap',
      description:
        'Empieza a usar runtz hoy, fortalece tu flujo de seguridad y adelántate a cada nueva función.',
    },
    eyebrow: '1.0.0 - ENE. 2027',
    title: 'Nuestro roadmap',
    body: 'Gracias a nuestros primeros usuarios por ayudar a perfeccionar la Release Candidate. Empieza a usar Runtz hoy y sé parte de lo que viene.',
    timelineLabel: 'Roadmap del producto Runtz',
    status: { completed: 'Completado', running: 'En curso', testing: 'En pruebas', preparing: 'Preparación para el lanzamiento', pending: 'Pendiente' },
    milestones: [
      { title: 'Proyecto iniciado', status: 'completed' },
      { title: 'Primera versión Release Candidate', status: 'completed' },
      { title: 'Primera estrella en GitHub', status: 'completed' },
      { title: 'Primer cliente', status: 'completed' },
      { title: 'Análisis de cloud', status: 'completed' },
      { title: 'Pulir la Release Candidate 1.0.0', status: 'running' },
      { date: 'Ene. 2027', title: 'Lanzamiento', emphasizedTitle: 'de la versión 1.0.0', status: 'preparing' },
      { date: 'Ene. 2027', title: 'Lanzamiento de DAST', status: 'pending' },
    ],
  },
};
