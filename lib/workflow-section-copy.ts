import type { Locale } from './i18n';

type WorkflowCardCopy = { title: string; accent: string; body: string };
type WorkflowSectionCopy = {
  title: string;
  body: string;
  cli: WorkflowCardCopy & {
    install: string; automation: string; clone: string; threshold: string; caption: string;
  };
  web: WorkflowCardCopy;
  integration: {
    caption: string; title: string; site: string; cli: string;
    siteBody: string; cliBody: string; continue: string;
  };
};

export const workflowSectionCopy: Record<Locale, WorkflowSectionCopy> = {
  en: {
    title: 'Your workflow. Your choice.',
    body: 'Run scans from your terminal, browser, AI assistant, or IDE. Choose the workflow that fits your team.',
    cli: {
      title: 'All scans from your terminal', accent: 'with the runtz Go CLI.',
      body: 'Run security scans locally or make runtz part of your CI/CD pipeline.',
      install: 'Get started with the CLI', automation: 'Fully customizable for your CI/CD.',
      clone: 'Clone code', threshold: 'Critical threshold reached',
      caption: 'Illustrative horizontal workflow: clone the code, pass runtz SAST, then fail runtz SCA at a configured critical severity gate.',
    },
    web: {
      title: 'Your security workspace', accent: 'in the runtz web interface.',
      body: 'Explore scans, manage integrations, and prioritize security findings in one place.',
    },
    integration: {
      caption: 'Illustrative integration setup: the cursor selects Continue under Connect through the site to choose the web interface.',
      title: 'How would you like to scan?',
      site: 'Connect through the site', cli: 'Scan with Runtz CLI',
      siteBody: 'Follow the guided setup and let Runtz scan your cloud automatically.',
      cliBody: 'Start a cloud scan from your terminal or CI pipeline. Send results to your workspace.',
      continue: 'Continue',
    },
  },
  'pt-br': {
    title: 'Seu fluxo. Sua escolha.',
    body: 'Execute scans pelo terminal, navegador, assistente de IA ou IDE. Escolha o fluxo que funciona para sua equipe.',
    cli: {
      title: 'Todos os scans pelo terminal', accent: 'com a CLI em Go do runtz.',
      body: 'Execute scans de segurança localmente ou integre o runtz ao seu pipeline de CI/CD.',
      install: 'Comece pela CLI', automation: 'Totalmente personalizável para seu CI/CD.',
      clone: 'Clonar código', threshold: 'Limite de críticos atingido',
      caption: 'Pipeline horizontal ilustrativa: clona o código, passa no runtz SAST e falha no runtz SCA por um limite de criticidade configurado.',
    },
    web: {
      title: 'Seu workspace de segurança', accent: 'na interface web do runtz.',
      body: 'Explore scans, gerencie integrações e priorize achados de segurança em um só lugar.',
    },
    integration: {
      caption: 'Configuração ilustrativa: o cursor clica em Continuar na opção Conectar pelo site para escolher a interface web.',
      title: 'Como você gostaria de escanear?',
      site: 'Conectar pelo site', cli: 'Escanear com Runtz CLI',
      siteBody: 'Siga a configuração guiada e deixe o Runtz escanear sua cloud automaticamente.',
      cliBody: 'Inicie um scan cloud pelo terminal ou CI e envie os resultados ao seu workspace.',
      continue: 'Continuar',
    },
  },
  es: {
    title: 'Tu flujo. Tu elección.',
    body: 'Ejecuta análisis desde tu terminal, navegador, asistente de IA o IDE. Elige el flujo que funciona para tu equipo.',
    cli: {
      title: 'Todos los análisis desde tu terminal', accent: 'con la CLI de runtz en Go.',
      body: 'Ejecuta análisis de seguridad localmente o integra runtz en tu pipeline de CI/CD.',
      install: 'Empieza con la CLI', automation: 'Totalmente personalizable para tu CI/CD.',
      clone: 'Clonar código', threshold: 'Umbral crítico alcanzado',
      caption: 'Pipeline horizontal ilustrativa: clona el código, pasa runtz SAST y falla runtz SCA por un umbral crítico configurado.',
    },
    web: {
      title: 'Tu espacio de seguridad', accent: 'en la interfaz web de runtz.',
      body: 'Explora análisis, gestiona integraciones y prioriza hallazgos de seguridad en un solo lugar.',
    },
    integration: {
      caption: 'Configuración ilustrativa: el cursor pulsa Continuar en Conectar desde el sitio para elegir la interfaz web.',
      title: '¿Cómo te gustaría analizar?',
      site: 'Conectar desde el sitio', cli: 'Analizar con Runtz CLI',
      siteBody: 'Sigue la configuración guiada y deja que Runtz analice tu nube automáticamente.',
      cliBody: 'Inicia un análisis cloud desde tu terminal o CI y envía los resultados a tu espacio.',
      continue: 'Continuar',
    },
  },
};
