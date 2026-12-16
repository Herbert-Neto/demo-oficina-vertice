export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface HeroPillar {
  code: string;
  title: string;
  description: string;
}

export type ServiceIconName =
  | 'clipboard-check'
  | 'disc'
  | 'sliders'
  | 'cpu'
  | 'droplets'
  | 'wind';

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: ServiceIconName;
}

export interface AboutPrinciple {
  title: string;
  description: string;
}

export type DifferentialIconName =
  | 'message-square'
  | 'search-check'
  | 'file-text'
  | 'layout-list'
  | 'shield-check';

export interface DifferentialItem {
  id: string;
  code: string;
  title: string;
  description: string;
  iconName: DifferentialIconName;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio', id: 'inicio' },
  { label: 'Serviços', href: '#servicos', id: 'servicos' },
  { label: 'Sobre', href: '#sobre', id: 'sobre' },
  { label: 'Diferenciais', href: '#diferenciais', id: 'diferenciais' },
  { label: 'Contato', href: '#contato', id: 'contato' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio', id: 'inicio' },
  { label: 'Serviços', href: '#servicos', id: 'servicos' },
  { label: 'Sobre', href: '#sobre', id: 'sobre' },
  { label: 'Diferenciais', href: '#diferenciais', id: 'diferenciais' },
  { label: 'Processo', href: '#processo', id: 'processo' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contato', href: '#contato', id: 'contato' },
];

export const HERO_PILLARS: HeroPillar[] = [
  {
    code: '01',
    title: 'Diagnóstico criterioso',
    description: 'Investigação técnica detalhada antes de indicar qualquer troca de componente.',
  },
  {
    code: '02',
    title: 'Orçamento prévio',
    description: 'Escopo detalhado e transparente, com execução iniciada apenas após sua aprovação.',
  },
  {
    code: '03',
    title: 'Segurança em foco',
    description: 'Atenção rigorosa aos sistemas críticos de frenagem, estabilidade e dirigibilidade.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'revisao-preventiva',
    code: '01',
    title: 'Revisão preventiva',
    description:
      'Inspeção programada dos principais sistemas do veículo para antecipar desgastes, evitar paradas inesperadas e preservar o desempenho no dia a dia.',
    highlights: ['Checklist estruturado de itens essenciais', 'Verificação de fluidos, correias e mangueiras'],
    iconName: 'clipboard-check',
  },
  {
    id: 'sistema-de-freios',
    code: '02',
    title: 'Sistema de freios',
    description:
      'Avaliação completa de pastilhas, discos, lonas, pinças e fluido de freio com foco total em resposta precisa e frenagem segura.',
    highlights: ['Medição de espessura de discos e pastilhas', 'Inspeção de estanqueidade e fluido hidráulico'],
    iconName: 'disc',
  },
  {
    id: 'suspensao-e-direcao',
    code: '03',
    title: 'Suspensão e direção',
    description:
      'Diagnóstico e manutenção de amortecedores, buchas, pivôs, terminais e caixa de direção para garantir estabilidade, conforto e controle.',
    highlights: ['Eliminação de folgas e ruídos estruturais', 'Avaliação do conjunto para rodagem estável'],
    iconName: 'sliders',
  },
  {
    id: 'diagnostico-eletronico',
    code: '04',
    title: 'Diagnóstico eletrônico',
    description:
      'Leitura técnica de módulos eletrônicos e sensores de injeção para identificar falhas com objetividade, reduzindo tentativas desnecessárias.',
    highlights: ['Interpretação criteriosa de códigos de falha', 'Análise de parâmetros de funcionamento em tempo real'],
    iconName: 'cpu',
  },
  {
    id: 'troca-de-oleo-e-filtros',
    code: '05',
    title: 'Troca de óleo e filtros',
    description:
      'Substituição de lubrificantes e filtros de óleo, ar, combustível e cabine respeitando a especificação indicada pelo fabricante do veículo.',
    highlights: ['Lubrificante adequado à especificação do motor', 'Revisão visual de vazamentos no cárter'],
    iconName: 'droplets',
  },
  {
    id: 'sistema-de-ar-condicionado',
    code: '06',
    title: 'Manutenção do sistema de ar-condicionado',
    description:
      'Verificação de eficiência térmica, higienização dos dutos e troca do filtro de cabine para manter conforto térmico e qualidade do ar interno.',
    highlights: ['Checagem de pressão e vazamentos no circuito', 'Higienização preventiva contra odores e impurezas'],
    iconName: 'wind',
  },
];

export const SERVICE_SELECT_OPTIONS: string[] = [
  ...SERVICES.map((service) => service.title),
  'Outro serviço / Avaliação geral',
];

export const ABOUT_PRINCIPLES: AboutPrinciple[] = [
  {
    title: 'Organização de bancada e rotina',
    description:
      'Cada veículo segue uma ordem de serviço estruturada, mantendo peças, etapas de inspeção e histórico técnico organizados do início à entrega.',
  },
  {
    title: 'Comunicação técnica sem ruído',
    description:
      'Explicamos o diagnóstico de forma clara e objetiva, separando o que exige atenção imediata do que pode ser planejado para a próxima revisão.',
  },
  {
    title: 'Atenção aos detalhes críticos',
    description:
      'Torque adequado, conferência visual pós-montagem e cuidado com acabamentos fazem parte do padrão operacional em cada atendimento.',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'atendimento-transparente',
    code: '01',
    title: 'Atendimento transparente',
    description:
      'Explicação direta sobre o estado do veículo, sem termos confusos ou recomendações sem justificativa técnica.',
    iconName: 'message-square',
  },
  {
    id: 'diagnostico-cuidadoso',
    code: '02',
    title: 'Diagnóstico cuidadoso',
    description:
      'Análise orientada pela causa real do sintoma antes de propor substituições, economizando tempo e evitando retrabalho.',
    iconName: 'search-check',
  },
  {
    id: 'orcamento-antes-da-execucao',
    code: '03',
    title: 'Orçamento antes da execução',
    description:
      'Nenhum reparo é realizado sem a apresentação prévia dos itens, valores estimados e aprovação explícita do cliente.',
    iconName: 'file-text',
  },
  {
    id: 'organizacao-do-servico',
    code: '04',
    title: 'Organização do serviço',
    description:
      'Fluxo de oficina disciplinado, ambiente limpo e acompanhamento por etapas para entregas previsíveis e bem documentadas.',
    iconName: 'layout-list',
  },
  {
    id: 'compromisso-com-a-seguranca',
    code: '05',
    title: 'Compromisso com a segurança',
    description:
      'Prioridade absoluta aos componentes que impactam diretamente a dirigibilidade, a frenagem e a integridade dos ocupantes.',
    iconName: 'shield-check',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Cliente solicita atendimento',
    description:
      'O motorista informa o modelo do veículo, o serviço desejado e os sinais percebidos na condução.',
  },
  {
    step: '02',
    title: 'Oficina recebe as informações',
    description:
      'A equipe analisa o relato inicial e organiza o agendamento da avaliação conforme o tipo de demanda.',
  },
  {
    step: '03',
    title: 'Veículo passa por avaliação',
    description:
      'O carro é inspecionado tecnicamente em bancada e, quando necessário, com diagnóstico eletrônico.',
  },
  {
    step: '04',
    title: 'Cliente recebe o orçamento',
    description:
      'Os achados da inspeção são apresentados com clareza, discriminando prioridades, peças e mão de obra.',
  },
  {
    step: '05',
    title: 'Serviço é executado após aprovação',
    description:
      'Somente com a autorização confirmada o reparo é realizado, seguido de conferência final antes da entrega.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'orcamento-previo',
    question: 'O orçamento é apresentado antes de qualquer serviço ser executado?',
    answer:
      'Sim. No fluxo de atendimento proposto pela Oficina Vértice, nenhum procedimento ou substituição de peça acontece sem a apresentação detalhada do orçamento e a aprovação expressa do cliente.',
  },
  {
    id: 'como-funciona-agendamento',
    question: 'Como funciona a solicitação de avaliação e agendamento?',
    answer:
      'O cliente preenche os dados básicos do veículo e descreve o sintoma ou serviço desejado no formulário de contato. Com essas informações, a oficina prepara a recepção e organiza o horário mais adequado para a inspeção técnica.',
  },
  {
    id: 'quando-fazer-revisao',
    question: 'Quando é recomendável fazer uma revisão preventiva?',
    answer:
      'A recomendação geral é acompanhar os intervalos de quilometragem ou tempo definidos no manual do fabricante, além de realizar uma checagem preventiva antes de viagens mais longas ou ao notar mudanças de comportamento no veículo.',
  },
  {
    id: 'diagnostico-eletronico-luz-painel',
    question: 'O diagnóstico eletrônico serve apenas quando há luz acesa no painel?',
    answer:
      'Não necessariamente. Embora seja essencial quando algum alerta acende no painel, a leitura dos parâmetros eletrônicos também ajuda a investigar perda de rendimento, falhas intermitentes, aumento de consumo ou partidas irregulares.',
  },
  {
    id: 'posso-aprovar-apenas-itens-prioritarios',
    question: 'Se a avaliação apontar mais de um item, posso priorizar o que é mais urgente?',
    answer:
      'Sim. Um diagnóstico organizado separa itens críticos de segurança e funcionamento imediato daqueles que podem ser acompanhados e programados em etapas futuras, permitindo uma decisão consciente.',
  },
  {
    id: 'site-demonstrativo',
    question: 'A Oficina Vértice é uma oficina mecânica real?',
    answer:
      'Não. A Oficina Vértice é uma empresa fictícia criada exclusivamente como projeto demonstrativo de portfólio por Herbert Neto, com o objetivo de apresentar um padrão profissional de desenvolvimento de sites institucionais.',
  },
];
