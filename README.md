# SENTINELA Lunar

**Onde investigar. O que falta saber. Por que a decisão muda.**

Um laboratório interativo para explorar recursos lunares, comparar regiões e testar premissas de missão. A SENTINELA transforma uma lista de possibilidades em uma discussão estruturada sobre evidência, capacidade operacional e próxima investigação.

[Abrir demonstração](https://soubeatrizkaroline.github.io/Demo_SentinelaLunar/) · [Explorar a metodologia](./docs/metodologia.md) · [Consultar fontes](./docs/fontes.md) · [Contribuir](./CONTRIBUTING.md)

![Qualidade](https://github.com/SouBeatrizKaroline/Demo_SentinelaLunar/actions/workflows/ci.yml/badge.svg)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-7c9b51)

![Interface da SENTINELA Lunar com mapa de regiões e painel de cenário](./docs/preview.png)

## Um cenário, várias decisões

Escolha um recurso, defina o objetivo e ajuste as capacidades da missão. Explore uma região no mapa, compare alternativas e veja quais limitações precisam ser resolvidas antes de avançar.

O MVP trabalha com três frentes: **água, produção de oxigênio e terras raras**. O foco é apoiar pesquisa e formular testes de extração. As recomendações têm regras visíveis e permanecem vinculadas às premissas usadas.

## O que já funciona

| Recurso | Experiência |
| --- | --- |
| Mapa interativo | Cinco regiões lunares com seleção e contexto de investigação. |
| Configuração de missão | Filtros por recurso, objetivo e data de referência. |
| Simulação de capacidades | Ajustes de orçamento de energia e capacidade de terreno em escala relativa. |
| Comparação | Leitura das diferenças entre regiões sob o mesmo cenário. |
| Biblioteca de fontes | Links para documentação de instrumentos, acervos e publicações primárias. |
| Cenário salvo | Persistência no navegador com `localStorage`. |
| Relatório portátil | Exportação do cenário em Markdown para revisão e documentação. |

**Escopo científico:** as pontuações são pedagógicas. O mapa é esquemático, as coordenadas são referências regionais e a data não calcula iluminação nem prevê condições locais. Nenhum resultado equivale à confirmação de uma reserva, rota segura ou operação de extração viável.

## Começar em dois minutos

Tenha Node.js 22.12 ou superior e npm instalados. As dependências e os scripts estão em [package.json](./package.json).

```bash
git clone https://github.com/SouBeatrizKaroline/Demo_SentinelaLunar.git
cd Demo_SentinelaLunar
npm ci
npm run dev
```

Abra o endereço informado no terminal. A aplicação funciona no navegador, sem backend, cadastro ou chave de API.

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run test` | Executa os testes automatizados. |
| `npm run check` | Executa a checagem de tipos e os testes. |

## Experimente este percurso

1. Selecione **oxigênio** e o objetivo de pesquisa.
2. Escolha uma região no mapa e leia o contexto e as limitações.
3. Reduza o orçamento relativo de energia e observe a mudança no resultado.
4. Compare com outra região usando as mesmas premissas.
5. Troque para teste de extração e identifique o que ainda exige ensaio.
6. Salve o cenário e exporte o relatório para discutir a decisão.

A pergunta central é: **qual informação faria a equipe escolher outro caminho?**

## Como interpretar o resultado

O motor combina parâmetros demonstrativos e restrições explícitas. Os mesmos dados de entrada produzem a mesma saída. Uma pontuação favorável não elimina uma restrição operacional, e um teste de extração continua condicionado à caracterização do material e a ensaios reais.

As fontes dão contexto às regiões e aos recursos. Nesta versão, seus mapas e arquivos científicos não são ingeridos automaticamente. Energia e terreno usam índices relativos de 0 a 100, sem conversão para kWh ou graus. Consulte a [metodologia](./docs/metodologia.md) antes de reutilizar um resultado.

## Construído para evoluir

React, TypeScript e Vite sustentam uma aplicação estática com cálculo local. A separação entre catálogo, regras de decisão e interface permite substituir parâmetros demonstrativos por observações rastreáveis em etapas futuras. Veja a [arquitetura](./docs/arquitetura.md).

### Roadmap

| Etapa | Entrega |
| --- | --- |
| **v0.1.0: explorar** | Mapa esquemático, cenários, comparação, fontes, persistência e relatório. |
| **Próxima: evidenciar** | Recortes reais de Moon Trek e PDS com produto, versão, resolução, unidade e incerteza. |
| **Depois: planejar** | Geometria de iluminação com SPICE, modelos de terreno e requisitos de equipamentos. |
| **Pesquisa futura** | Avaliação de sensibilidade, revisão por especialistas e validação com casos documentados. |

As etapas futuras descrevem intenções de desenvolvimento. Não representam recursos disponíveis no MVP.

## Fontes e créditos

Todos os links de referência utilizados na documentação estão reunidos aqui. Os acervos científicos fornecem contexto e caminhos de investigação. A versão inicial não consulta seus dados em tempo real.

| Referência | Aplicação e alcance |
| --- | --- |
| [NASA Moon Trek](https://trek.nasa.gov/moon/) | Ponto de partida para análise espacial e futura coleta de evidências. |
| [LROC QuickMap](https://quickmap.lroc.asu.edu/) | Consulta de imagens e contexto de terreno. |
| [Lunar Orbital Data Explorer](https://ode.rsl.wustl.edu/moon/) | Busca de produtos e metadados. |
| [NASA PDS: missão LRO](https://pds-geosciences.wustl.edu/missions/lro/default.htm) | Acervo dos instrumentos da Lunar Reconnaissance Orbiter. |
| [NASA LCROSS](https://science.nasa.gov/mission/lcross/) | Contexto da evidência de água em Cabeus. |
| [LROC WAC: produto de abundância de TiO₂](https://ode.rsl.wustl.edu/moon0/pagehelp/Content/Missions_Instruments/LRO/LROC/SDR/SDWTIO.htm) | Estimativa espectral de TiO₂; não equivale a rendimento de extração. |
| [Sato et al., 2017](https://doi.org/10.1016/j.icarus.2017.06.013) | Publicação de referência indicada na documentação do produto TiO₂. |
| [USGS: Rare earth elements on the Moon](https://www.usgs.gov/publications/rare-earth-elements-moon) | Terras raras, KREEP e limites de exploração. |
| [USGS: Clementine observations of the Aristarchus region](https://www.usgs.gov/publications/clementine-observations-aristarchus-region-moon) | Composição e contexto geológico do planalto de Aristarchus. |
| [NASA NTRS: Aristarchus Plateau e recursos locais](https://ntrs.nasa.gov/api/citations/19970025435/downloads/19970025435.pdf) | Estudo histórico sobre o interesse dos depósitos piroclásticos. |
| [PDS: Lunar Prospector, produtos especiais](https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html) | Contexto geoquímico regional. |
| [NASA/JPL: Moon Mineralogy Mapper](https://www.jpl.nasa.gov/missions/moon-mineralogy-mapper-m3/) | Caracterização mineralógica por observações espectrais. |
| [PDS: Diviner](https://pds-geosciences.wustl.edu/missions/lro/diviner.htm) | Observações térmicas e produtos derivados. |
| [PDS: LOLA](https://pds-geosciences.wustl.edu/missions/lro/lola.htm) | Altimetria e topografia. |
| [NASA/JPL NAIF: SPICE](https://naif.jpl.nasa.gov/naif/) | Referência para futura geometria de iluminação. |
| [NASA NTRS: estudo de processamento](https://ntrs.nasa.gov/citations/20060028456) | Referência de engenharia para estudar produção de oxigênio. |
| [NASA: exposição à poeira de corpos celestes](https://www.nasa.gov/directorates/esdmd/hhp/risk-of-adverse-health-performance-effects-of-celestial-dust-exposure/) | Requisitos de proteção em operações futuras. |
| [INPE: clima espacial](https://www.gov.br/inpe/pt-br/area-conhecimento/engenharia-e-ciencias-espaciais/cgce/ciencia-espacial/clima-espacial) | Referência brasileira complementar, sem previsão lunar integrada. |
| [Serviço Geológico do Brasil: dados abertos](https://opendata.sgb.gov.br/) | Referência de organização de informações geocientíficas. |
| [NASA SVS: CGI Moon Kit](https://svs.gsfc.nasa.gov/4720/) | Origem da textura lunar usada na interface. Uso visual; não alimenta o cálculo ou valida os marcadores. |
| [NASA SVS: textura lunar 2K](https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_2k.jpg) | Arquivo de imagem incluído no projeto, com crédito ao NASA Scientific Visualization Studio. |

As observações e seus limites estão detalhados em [fontes e rastreabilidade](./docs/fontes.md).

## Documentação

- [Metodologia e limites](./docs/metodologia.md)
- [Fontes e rastreabilidade](./docs/fontes.md)
- [Arquitetura e decisões técnicas](./docs/arquitetura.md)
- [Validação do MVP](./docs/validacao.md)
- [Uso no Space Mining Challenge](./docs/desafio.md)
- [Guia de contribuição](./CONTRIBUTING.md)

Projeto independente de portfólio e pesquisa exploratória. As instituições citadas são fontes de referência e não endossam a aplicação.

## Licença e materiais de terceiros

O código deste projeto está disponível sob a [licença MIT](./LICENSE). A textura lunar mantém o crédito ao NASA Scientific Visualization Studio e não constitui dado de análise neste MVP. As fontes tipográficas DM Sans e Space Grotesk usam a SIL Open Font License, incluída em [licenças tipográficas](./public/font-licenses.txt). Dados, publicações e marcas de terceiros permanecem sujeitos às condições de seus respectivos responsáveis.

## Publicação

O GitHub Actions verifica tipos, executa os testes e gera a aplicação. A demonstração é publicada no GitHub Pages após a validação. Para hospedar em outro serviço estático, publique o conteúdo de `dist/` após executar `npm run build`.
