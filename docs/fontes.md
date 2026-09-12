# Fontes e rastreabilidade

As referências abaixo sustentam o contexto do projeto e indicam caminhos de pesquisa. Elas não constituem uma integração automática de dados com a aplicação. O catálogo do MVP utiliza resumos e parâmetros demonstrativos.

## Exploração espacial

| Fonte | Uso possível | Limite para o MVP |
| --- | --- | --- |
| [NASA Moon Trek](https://trek.nasa.gov/moon/) | Explorar camadas e preparar evidências espaciais. | Nenhum recorte foi extraído e validado para alimentar o motor. |
| [LROC QuickMap](https://quickmap.lroc.asu.edu/) | Inspecionar imagens e contexto de terreno. | Acesso externo, sem mapa integrado ao aplicativo. |
| [Lunar Orbital Data Explorer](https://ode.rsl.wustl.edu/moon/) | Localizar produtos e metadados de observações. | Download e processamento científicos ficam para etapa posterior. |

## Recursos e condições de investigação

| Fonte primária | O que sustenta | O que não demonstra |
| --- | --- | --- |
| [NASA LCROSS](https://science.nasa.gov/mission/lcross/) | Evidência de água no material investigado pela missão na região de Cabeus. | Concentração homogênea ou reserva recuperável em toda a cratera. |
| [PDS: LROC WAC TiO₂](https://ode.rsl.wustl.edu/moon0/pagehelp/Content/Missions_Instruments/LRO/LROC/SDR/SDWTIO.htm) | Produto de abundância estimada de TiO₂, em porcentagem em massa, a 400 m por pixel. | Porcentagem direta de ilmenita ou rendimento de extração de oxigênio. |
| [USGS: Rare earth elements on the Moon](https://www.usgs.gov/publications/rare-earth-elements-moon) | Contexto de terras raras e materiais KREEP, com discussão dos limites de exploração. | Viabilidade comercial comprovada. |
| [USGS: Clementine observations of the Aristarchus region](https://www.usgs.gov/publications/clementine-observations-aristarchus-region-moon) | Composição e história geológica da região de Aristarchus. | Composição de uma amostra específica no marcador do MVP. |
| [NASA NTRS: Aristarchus Plateau](https://ntrs.nasa.gov/api/citations/19970025435/downloads/19970025435.pdf) | Interesse histórico em depósitos piroclásticos para utilização de recursos locais. | Validação de uma instalação atual de extração. |
| [PDS: Lunar Prospector, produtos especiais](https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html) | Produtos geoquímicos regionais, incluindo tório, ferro e hidrogênio. | Mapa direto de reservas de terras raras. |
| [NASA/JPL: Moon Mineralogy Mapper](https://www.jpl.nasa.gov/missions/moon-mineralogy-mapper-m3/) | Contexto das observações mineralógicas do M³ na Chandrayaan-1. | Quantificação universal de todos os elementos. |
| [PDS: Diviner](https://pds-geosciences.wustl.edu/missions/lro/diviner.htm) | Acervo de observações térmicas e produtos derivados. | Confirmação isolada de gelo extraível. |
| [PDS: LOLA](https://pds-geosciences.wustl.edu/missions/lro/lola.htm) | Acervo de altimetria e topografia. | Rota segura sem análise de escala, obstáculos e veículo. |
| [NASA/JPL NAIF: SPICE](https://naif.jpl.nasa.gov/naif/) | Referência para cálculo de geometria espacial. | Previsão já implementada na SENTINELA. |

O briefing do desafio solicita os **Diviner Polar Resource Products V2.0**. Na futura ingestão, registrar o identificador completo, a versão e os avisos do acervo antes de processar os arquivos. Uma página de catálogo não substitui a leitura da documentação do produto usado.

## Referências de extração e áreas complementares

| Referência | Papel no projeto |
| --- | --- |
| [NASA NTRS: registro 20060028456](https://ntrs.nasa.gov/citations/20060028456) | Referência técnica para estudar produção de oxigênio e premissas de processamento. |
| [NASA: exposição à poeira de corpos celestes](https://www.nasa.gov/directorates/esdmd/hhp/risk-of-adverse-health-performance-effects-of-celestial-dust-exposure/) | Pesquisa de requisitos de contenção e proteção em futuras operações. |
| [INPE: clima espacial](https://www.gov.br/inpe/pt-br/area-conhecimento/engenharia-e-ciencias-espaciais/cgce/ciencia-espacial/clima-espacial) | Referência brasileira de acompanhamento do ambiente espacial. |
| [SGB: dados abertos](https://opendata.sgb.gov.br/) | Referência para organização de dados geocientíficos. |

Essas referências complementares não fornecem entradas ao motor do MVP. Dados terrestres e produtos do ambiente Sol-Terra precisam de avaliação de aplicabilidade antes de sustentar uma conclusão local sobre a Lua.

## Crédito visual

A textura lunar da interface tem origem no [CGI Moon Kit, NASA Scientific Visualization Studio](https://svs.gsfc.nasa.gov/4720/). Ela compõe a apresentação visual. A textura, os marcadores e suas posições na interface não são utilizados para medir recursos, terreno ou condições de operação.

Métodos de levantamento inicial e monitoramento utilizados em outras áreas podem orientar perguntas de pesquisa. Sua adoção não implica equivalência física entre ambientes marinhos, terrestres e lunares.

## Ficha mínima de evidência

```text
Título da evidência:
Pergunta que ela ajuda a responder:
Instituição e instrumento:
URL e data de acesso:
Identificador do produto e versão:
Data ou intervalo de observação:
Região, coordenadas e sistema de referência:
Unidade, resolução e escala de análise:
Valor observado e tratamento aplicado:
Incerteza e limitações:
Interpretação para a decisão:
O que permanece sem confirmação:
```

Ao citar mapas ou publicações em uma apresentação, preservar os créditos recomendados pelo acervo. As fontes citadas não aprovam nem validam automaticamente o uso realizado neste projeto.
