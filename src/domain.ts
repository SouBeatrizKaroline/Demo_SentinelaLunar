export type Resource = 'all' | 'oxygen' | 'water' | 'ree';
export type Objective = 'research' | 'extraction';

export interface Site {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  resources: Resource[];
  summary: string;
  evidence: string[];
  unknowns: string[];
  nextMeasurement: string;
  sourceIds: string[];
  /** Dificuldade ilustrativa de 0 a 100. Não representa graus de declividade. */
  terrain: number;
  /** Demanda ilustrativa de 0 a 100. Não representa energia em kWh. */
  energy: number;
  /** Interesse científico editorial de 0 a 100. Não é uma medida orbital. */
  science: number;
}

export interface Source {
  id: string;
  title: string;
  agency: string;
  url: string;
  description: string;
  kind: 'dataset' | 'paper' | 'portal';
}

export interface Scenario {
  resource: Resource;
  objective: Objective;
  energy: number;
  terrainLimit: number;
  date: string;
}

export interface Evaluation {
  score: number;
  status: 'investigate' | 'conditional' | 'excluded';
  reasons: string[];
  nextAction: string;
}

export const modelVersion = '0.1.0';

export const resourceLabels: Record<Resource, string> = {
  all: 'Todos os recursos',
  oxygen: 'Oxigênio do regolito',
  water: 'Água',
  ree: 'Terras raras',
};

export const objectiveLabels: Record<Objective, string> = {
  research: 'Pesquisa e prospecção',
  extraction: 'Teste de extração',
};

export const statusLabels: Record<Evaluation['status'], string> = {
  investigate: 'Investigar',
  conditional: 'Condicionado',
  excluded: 'Fora do cenário',
};

export const assumptions = [
  'Energia, terreno e interesse científico são índices ilustrativos de 0 a 100, definidos para a demonstração. Não foram extraídos de rasters ou medidos nestes pontos.',
  'As coordenadas são referências geográficas aproximadas. Não identificam áreas de pouso, jazidas ou rotas validadas.',
  'A data organiza o plano. Esta versão não calcula efemérides, iluminação, temperatura ou comunicação para o dia selecionado.',
  'A pontuação organiza cenários. Não é probabilidade de encontrar um recurso, estimativa de reserva ou comprovação de viabilidade.',
  'As referências científicas sustentam o contexto regional. A análise de camadas e a leitura de valores de uma área específica ainda precisam ser realizadas.',
];

export const sources: Source[] = [
  {
    id: 'moon-trek',
    title: 'Moon Trek',
    agency: 'NASA / JPL / SSERVI',
    url: 'https://trek.nasa.gov/moon/',
    description: 'Portal de mapas e ferramentas de análise lunar. Ponto de partida para registrar camadas, coordenadas e recortes espaciais.',
    kind: 'portal',
  },
  {
    id: 'quickmap',
    title: 'LROC QuickMap',
    agency: 'Arizona State University / LROC',
    url: 'https://quickmap.lroc.asu.edu/',
    description: 'Inspeção de imagens e relevo lunar. Complementa a investigação espacial e a análise de obstáculos.',
    kind: 'portal',
  },
  {
    id: 'tio2',
    title: 'LROC WAC TiO₂ Abundance Map',
    agency: 'NASA PDS / LROC',
    url: 'https://ode.rsl.wustl.edu/moon0/pagehelp/Content/Missions_Instruments/LRO/LROC/SDR/SDWTIO.htm',
    description: 'Estimativa orbital de TiO₂ em porcentagem em massa, a 400 m por pixel. Não mede diretamente ilmenita ou rendimento de oxigênio.',
    kind: 'dataset',
  },
  {
    id: 'm3',
    title: 'Moon Mineralogy Mapper',
    agency: 'NASA / JPL; Chandrayaan-1 / ISRO',
    url: 'https://www.jpl.nasa.gov/missions/moon-mineralogy-mapper-m3/',
    description: 'Observações espectrais para caracterização mineralógica. A interpretação depende do mineral, da resolução e do método.',
    kind: 'portal',
  },
  {
    id: 'lola',
    title: 'LRO LOLA',
    agency: 'NASA PDS',
    url: 'https://pds-geosciences.wustl.edu/missions/lro/lola.htm',
    description: 'Dados de altimetria e topografia. A capacidade de operação exige verificar escala do terreno, obstáculos e limites do veículo.',
    kind: 'dataset',
  },
  {
    id: 'diviner',
    title: 'Diviner Polar Resource Products',
    agency: 'NASA PDS',
    url: 'https://pds-geosciences.wustl.edu/missions/lro/diviner.htm',
    description: 'Produtos térmicos e de recursos polares. Usar o produto PRP V2.0 solicitado no briefing e registrar sua versão na análise.',
    kind: 'dataset',
  },
  {
    id: 'lcross',
    title: 'LCROSS: investigação de água em Cabeus',
    agency: 'NASA',
    url: 'https://science.nasa.gov/mission/lcross/',
    description: 'A missão encontrou água no material exposto pelo impacto em Cabeus. O resultado não descreve uniformemente toda a cratera.',
    kind: 'portal',
  },
  {
    id: 'prospector',
    title: 'Lunar Prospector: produtos especiais',
    agency: 'NASA PDS',
    url: 'https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html',
    description: 'Mapas geoquímicos, incluindo tório e ferro. Tório é contexto geoquímico e não uma medição direta de reservas de terras raras.',
    kind: 'dataset',
  },
  {
    id: 'usgs-ree',
    title: 'Rare earth elements on the Moon',
    agency: 'USGS',
    url: 'https://www.usgs.gov/publications/rare-earth-elements-moon',
    description: 'Síntese de 2025 sobre KREEP e terras raras. A viabilidade depende de exploração adicional, infraestrutura e condições econômicas.',
    kind: 'paper',
  },
  {
    id: 'aristarchus',
    title: 'Clementine observations of the Aristarchus region',
    agency: 'USGS / Science',
    url: 'https://www.usgs.gov/publications/clementine-observations-aristarchus-region-moon',
    description: 'Estudo de composição e história geológica com dados Clementine, incluindo depósitos de vidro piroclástico.',
    kind: 'paper',
  },
  {
    id: 'aristarchus-isru',
    title: 'Aristarchus Plateau: potencial para utilização de recursos',
    agency: 'NASA NTRS',
    url: 'https://ntrs.nasa.gov/api/citations/19970025435/downloads/19970025435.pdf',
    description: 'Estudo de interesse de depósitos piroclásticos para recursos locais. É referência histórica, não validação de uma operação atual.',
    kind: 'paper',
  },
];

/** Marcadores regionais conceituais, sem classificação oficial de jazidas. */
export const sites: Site[] = [
  {
    id: 'tranquillitatis',
    name: 'Mare Tranquillitatis',
    region: 'Mares basálticos',
    lat: 8.5,
    lon: 31.4,
    resources: ['oxygen'],
    summary: 'Comparar materiais basálticos de interesse para pesquisar a produção de oxigênio a partir do regolito.',
    evidence: [
      'LROC WAC: existe um produto de abundância estimada de TiO₂ para comparar unidades basálticas. Nenhum pixel deste marcador foi amostrado no MVP.',
      'M³: dados espectrais permitem investigar a mineralogia. Uma abundância de TiO₂ não substitui a identificação e a quantificação de ilmenita.',
      'LOLA e Moon Trek: camadas de topografia e iluminação precisam ser analisadas para selecionar uma área operacional.',
    ],
    unknowns: [
      'Teor de ilmenita, granulometria e composição de uma amostra no local.',
      'Rendimento de recuperação, demanda térmica e perdas do processo.',
      'Declividade, obstáculos e disponibilidade de energia da área escolhida.',
    ],
    nextMeasurement: 'Selecionar um recorte no Moon Trek e cruzar TiO₂, mineralogia e relevo; depois definir um ensaio com amostra caracterizada.',
    sourceIds: ['moon-trek', 'tio2', 'm3', 'lola'],
    terrain: 25,
    energy: 45,
    science: 82,
  },
  {
    id: 'procellarum',
    name: 'Oceanus Procellarum',
    region: 'Mares basálticos',
    lat: 18.4,
    lon: -57.4,
    resources: ['oxygen'],
    summary: 'Uma alternativa regional para comparar unidades basálticas e a prioridade de caracterização mineral.',
    evidence: [
      'LROC WAC: o mapa de TiO₂ oferece uma base para comparar unidades do mare. O marcador não representa um máximo de concentração.',
      'M³: a caracterização espectral pode separar materiais de interesse antes de propor uma rota de processamento.',
      'LROC e LOLA: imagens e topografia são necessárias para investigar obstáculos e a operação no local.',
    ],
    unknowns: [
      'Variação de composição entre unidades e profundidades.',
      'Concentração e recuperação de materiais na área selecionada.',
      'Rota acessível, escala dos obstáculos e infraestrutura energética.',
    ],
    nextMeasurement: 'Comparar recortes equivalentes de Procellarum e Tranquillitatis usando os mesmos produtos e critérios.',
    sourceIds: ['moon-trek', 'quickmap', 'tio2', 'm3', 'lola'],
    terrain: 35,
    energy: 50,
    science: 77,
  },
  {
    id: 'aristarchus',
    name: 'Planalto de Aristarchus',
    region: 'Depósitos piroclásticos',
    lat: 26,
    lon: -51,
    resources: ['oxygen'],
    summary: 'Explorar a diversidade geológica e os vidros vulcânicos como candidatos à pesquisa de recursos do regolito.',
    evidence: [
      'Clementine: estudos publicados descrevem depósitos de vidro piroclástico e diversidade mineralógica no planalto.',
      'NASA NTRS: a literatura discute depósitos piroclásticos como candidatos à utilização de recursos locais, incluindo oxigênio.',
      'M³ e LOLA: composição e relevo precisam de análise conjunta antes de escolher um ponto de coleta.',
    ],
    unknowns: [
      'Composição, espessura e mistura de materiais na área de interesse.',
      'Processo adequado ao material e rendimento medido de recuperação.',
      'Acessibilidade de bordas, canais e superfícies irregulares.',
    ],
    nextMeasurement: 'Definir uma pergunta mineralógica e comparar espectros com a geologia e a topografia do mesmo recorte.',
    sourceIds: ['moon-trek', 'aristarchus', 'aristarchus-isru', 'm3', 'lola'],
    terrain: 58,
    energy: 60,
    science: 88,
  },
  {
    id: 'cabeus',
    name: 'Cratera Cabeus',
    region: 'Polo sul lunar',
    lat: -85.3,
    lon: -41.6,
    resources: ['water'],
    summary: 'Investigar gelo e voláteis com o resultado da LCROSS como evidência regional, sem extrapolar para toda a cratera.',
    evidence: [
      'LCROSS: água foi identificada no material exposto pelo impacto em Cabeus. A evidência corresponde à região investigada pela missão.',
      'Diviner PRP V2.0: os produtos térmicos ajudam a investigar condições de preservação de gelo; não estimam sozinhos água recuperável.',
      'LOLA: relevo e acesso exigem análise de detalhe. O marcador é aproximado e não reproduz o ponto de impacto da LCROSS.',
    ],
    unknowns: [
      'Distribuição, profundidade, concentração e estado dos voláteis.',
      'Controle térmico, suprimento de energia e comunicação em sombra.',
      'Água recuperável, contaminantes e estabilidade do material durante o teste.',
    ],
    nextMeasurement: 'Relacionar o local da evidência LCROSS às camadas térmicas e de relevo e definir uma campanha de amostragem.',
    sourceIds: ['moon-trek', 'lcross', 'diviner', 'lola'],
    terrain: 78,
    energy: 82,
    science: 92,
  },
  {
    id: 'pkt',
    name: 'Procellarum KREEP Terrane',
    region: 'Província geoquímica PKT',
    lat: 20,
    lon: -20,
    resources: ['ree'],
    summary: 'Priorizar perguntas sobre terras raras em um contexto geoquímico favorável. A região não equivale a uma reserva mineral.',
    evidence: [
      'USGS: materiais KREEP contêm potássio, terras raras e fósforo; a viabilidade depende de exploração adicional.',
      'Lunar Prospector: mapas de tório fornecem contexto geoquímico regional. Não são mapas diretos de reservas de terras raras.',
      'M³ e topografia: materiais e unidades precisam ser caracterizados em escala apropriada; este ponto é apenas uma referência regional.',
    ],
    unknowns: [
      'Quais elementos e minerais portadores ocorrem na área e em que concentração.',
      'Escala, continuidade, profundidade e heterogeneidade dos materiais.',
      'Método de separação, reagentes, energia, rejeitos e destino do produto.',
    ],
    nextMeasurement: 'Combinar geoquímica regional e unidades geológicas para justificar uma campanha de amostragem com análise elementar.',
    sourceIds: ['moon-trek', 'prospector', 'usgs-ree', 'm3', 'lola'],
    terrain: 48,
    energy: 65,
    science: 85,
  },
];

export const defaultScenario: Scenario = {
  resource: 'all',
  objective: 'research',
  energy: 72,
  terrainLimit: 65,
  date: '2026-09-13',
};

const isIndex = (value: number): boolean =>
  Number.isFinite(value) && value >= 0 && value <= 100;

/** A folga de 0 a 50 pontos vira adequação de 50 a 100. */
const adequacy = (margin: number): number => Math.min(100, 50 + margin);

/**
 * Regras do cenário, todas ilustrativas:
 * 1. Recurso, energia e terreno são condições obrigatórias, não compensáveis.
 * 2. Testar extração acrescenta 15 pontos de demanda energética.
 * 3. Pesquisa usa pesos 60/25/15 para ciência/energia/terreno.
 *    Extração usa 35/40/25. As adequações dependem das folgas do cenário.
 * 4. Folgas inferiores a 10 pontos deixam a pesquisa condicionada.
 * 5. Extração permanece condicionada a ensaios e validação física.
 * A data não participa da avaliação: este módulo não calcula efemérides.
 */
export function evaluateSite(site: Site, scenario: Scenario): Evaluation {
  const invalid: string[] = [];
  if (!isIndex(scenario.energy)) invalid.push('Energia do cenário deve estar entre 0 e 100.');
  if (!isIndex(scenario.terrainLimit)) invalid.push('Capacidade de terreno deve estar entre 0 e 100.');
  if (!isIndex(site.energy) || !isIndex(site.terrain) || !isIndex(site.science)) {
    invalid.push('Os índices do local precisam ser números entre 0 e 100.');
  }
  if (!(scenario.resource in resourceLabels) || !(scenario.objective in objectiveLabels)) {
    invalid.push('Recurso ou objetivo inválido para este modelo.');
  }
  if (invalid.length) {
    return { score: 0, status: 'excluded', reasons: invalid, nextAction: 'Corrigir os parâmetros antes de comparar locais.' };
  }

  const demand = site.energy + (scenario.objective === 'extraction' ? 15 : 0);
  const energyMargin = scenario.energy - demand;
  const terrainMargin = scenario.terrainLimit - site.terrain;
  const blockers: string[] = [];

  if (scenario.resource !== 'all' && !site.resources.includes(scenario.resource)) {
    blockers.push(`Sem associação com ${resourceLabels[scenario.resource].toLocaleLowerCase('pt-BR')} no catálogo deste MVP. Isso não comprova ausência do recurso.`);
  }
  if (energyMargin < 0) {
    blockers.push(`Energia insuficiente no cenário: demanda ${demand}, disponível ${scenario.energy}. Déficit de ${Math.abs(energyMargin)} pontos ilustrativos.`);
  }
  if (terrainMargin < 0) {
    blockers.push(`Terreno além da capacidade simulada: dificuldade ${site.terrain}, capacidade ${scenario.terrainLimit}. Diferença de ${Math.abs(terrainMargin)} pontos.`);
  }
  if (blockers.length) {
    return {
      score: 0,
      status: 'excluded',
      reasons: blockers,
      nextAction: 'Revisar as condições impeditivas ou escolher outro local. Interesse científico não compensa restrições de operação.',
    };
  }

  const weights = scenario.objective === 'research' ? [0.6, 0.25, 0.15] : [0.35, 0.4, 0.25];
  const energyAdequacy = adequacy(energyMargin);
  const terrainAdequacy = adequacy(terrainMargin);
  const score = Math.round(
    weights[0] * site.science + weights[1] * energyAdequacy + weights[2] * terrainAdequacy,
  );
  const conditional = scenario.objective === 'extraction' || energyMargin < 10 || terrainMargin < 10;
  const reasons = [
    `Energia atende ao cenário com folga de ${energyMargin} pontos: disponível ${scenario.energy}, demanda ${demand}.`,
    `Terreno atende ao cenário com folga de ${terrainMargin} pontos: capacidade ${scenario.terrainLimit}, dificuldade ${site.terrain}.`,
    `Índice ${score}/100: ${Math.round(weights[0] * 100)}% interesse científico, ${Math.round(weights[1] * 100)}% adequação energética e ${Math.round(weights[2] * 100)}% adequação de terreno. Todos os índices são ilustrativos.`,
  ];
  if (energyMargin < 10 || terrainMargin < 10) {
    reasons.push('Há menos de 10 pontos de folga em uma condição. O cenário requer revisão antes de avançar.');
  }
  if (scenario.objective === 'extraction') {
    reasons.push('A extração exige ensaios de rendimento e validação dos equipamentos. O modelo acrescenta 15 pontos ilustrativos à demanda energética.');
    if (scenario.resource === 'all') reasons.push('Definir um recurso e uma rota de processamento antes de elaborar o teste de extração.');
  }
  return {
    score,
    status: conditional ? 'conditional' : 'investigate',
    reasons,
    nextAction: scenario.objective === 'extraction'
      ? `Antes do teste de extração: ${site.nextMeasurement.charAt(0).toLocaleLowerCase('pt-BR')}${site.nextMeasurement.slice(1)}`
      : site.nextMeasurement,
  };
}

export function rankSites(scenario: Scenario): Array<{ site: Site } & Evaluation> {
  return sites
    .map((site) => ({ site, ...evaluateSite(site, scenario) }))
    .sort((left, right) => right.score - left.score || left.site.id.localeCompare(right.site.id));
}

/** Relatório local e reproduzível: não declara uma decisão humana ainda não tomada. */
export function buildReport(scenario: Scenario, selectedId: string): string {
  const site = sites.find((candidate) => candidate.id === selectedId);
  if (!site) throw new Error('Local selecionado não pertence ao catálogo.');

  const result = evaluateSite(site, scenario);
  const ranking = rankSites(scenario);
  const selectedSources = sources.filter((source) => site.sourceIds.includes(source.id));
  const table = ranking.map((entry, index) =>
    `| ${index + 1} | ${entry.site.name} | ${entry.score}/100 | ${statusLabels[entry.status]} |`,
  ).join('\n');

  return [
    '# SENTINELA Lunar',
    '',
    '## Registro de cenário',
    '',
    `Modelo: ${modelVersion}. Data de planejamento: ${scenario.date || 'não informada'}.`,
    'A data é um rótulo. Não foi calculada uma janela real de iluminação ou operação.',
    '',
    `- Recurso: ${resourceLabels[scenario.resource] ?? 'inválido'}.`,
    `- Objetivo: ${objectiveLabels[scenario.objective] ?? 'inválido'}.`,
    `- Energia disponível: ${scenario.energy}/100, índice ilustrativo.`,
    `- Capacidade de terreno: ${scenario.terrainLimit}/100, índice ilustrativo.`,
    '',
    '## Local selecionado',
    '',
    `${site.name}, ${site.region}.`,
    `Referência aproximada: latitude ${site.lat}°, longitude ${site.lon}° (leste positivo). Não é um local de pouso validado.`,
    '',
    site.summary,
    '',
    `Resultado: **${statusLabels[result.status]}**, índice **${result.score}/100**.`,
    'O resultado organiza a análise; não constitui uma decisão de missão aprovada.',
    '',
    ...result.reasons.map((reason) => `- ${reason}`),
    '',
    '## Base documental e análises pendentes',
    '',
    ...site.evidence.map((evidence) => `- ${evidence}`),
    '',
    '## O que ainda falta saber',
    '',
    ...site.unknowns.map((unknown) => `- ${unknown}`),
    '',
    '## Próxima ação',
    '',
    result.nextAction,
    '',
    '## Comparação do cenário',
    '',
    '| Ordem | Região | Índice ilustrativo | Condição |',
    '| --- | --- | --- | --- |',
    table,
    '',
    '## Regra de cálculo e condições obrigatórias',
    '',
    'Recurso incompatível, energia insuficiente ou terreno além da capacidade produzem exclusão e índice zero. Essas condições não podem ser compensadas por interesse científico.',
    'Para locais elegíveis: adequação = min(100, 50 + folga). Folga energética = energia disponível menos demanda. Folga de terreno = capacidade menos dificuldade.',
    'Pesquisa: arredondar(0,60 × ciência + 0,25 × adequação energética + 0,15 × adequação de terreno). Extração: pesos 0,35, 0,40 e 0,25; a demanda energética recebe 15 pontos adicionais.',
    'Pesquisa com folga inferior a 10 pontos permanece condicionada. Extração sempre permanece condicionada a caracterização, ensaios e validação física.',
    '',
    '## Limitações',
    '',
    ...assumptions.map((assumption) => `- ${assumption}`),
    '- Os filtros representam associações selecionadas para este catálogo, não um inventário de todos os materiais presentes em cada região.',
    '',
    '## Fontes do local',
    '',
    ...selectedSources.map((source) => `- [${source.title}](${source.url}) | ${source.agency}. ${source.description}`),
    '',
    '## Rastreabilidade da análise',
    '',
    'Relatório produzido por regras determinísticas a partir do cenário selecionado. Não utiliza um modelo de linguagem para inferir reservas ou gerar a pontuação.',
    'Antes da entrega do desafio: registrar a análise humana das camadas no Moon Trek, validar três evidências espaciais, definir recurso e área de operação, detalhar extração e utilização e preencher o registro do uso de IA da equipe.',
    '',
  ].join('\n');
}

export function isMissionDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  if (value < '2020-01-01' || value > '2100-12-31') return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}
