# Arquitetura

## Escopo da aplicação

A SENTINELA é uma aplicação estática em React e TypeScript, construída com Vite. Interface, regras de comparação, exportação e persistência são executadas no navegador.

```mermaid
flowchart LR
    A[Catálogo demonstrativo] --> C[Motor determinístico]
    B[Configuração da missão] --> C
    C --> D[Mapa e resultado]
    C --> E[Comparação]
    B --> F[localStorage]
    C --> G[Relatório Markdown]
    H[Fontes primárias] --> I[Biblioteca de links]
```

A biblioteca permite consultar fontes externas. Ela não alimenta o motor por chamadas de API nesta versão.

## Responsabilidades

| Parte | Responsabilidade |
| --- | --- |
| Catálogo | Regiões, contexto, referências e parâmetros demonstrativos. |
| Motor | Aplicar regras aos recursos, objetivos e capacidades selecionados. |
| Interface | Tornar premissas, resultados e limitações legíveis. |
| Persistência | Gravar e recuperar o cenário no navegador. |
| Exportação | Produzir um arquivo Markdown para revisão fora do aplicativo. |

## Decisões técnicas

**Cálculo local:** permite usar o protótipo sem infraestrutura de servidor ou credenciais de serviços externos.

**Regras determinísticas:** facilitam explicar e testar alterações de resultado. Os cálculos são executados localmente, com as mesmas regras em todas as sessões.

**Dados tipados:** explicitam a diferença entre configuração, referência regional e resultado calculado.

**Persistência local:** o cenário salvo pertence ao armazenamento deste navegador e endereço. Limpar os dados do site, trocar de navegador ou usar outro dispositivo pode tornar o cenário indisponível. A exportação permite guardar uma cópia independente.

## Desenvolvimento e distribuição

Use os scripts de [package.json](../package.json) para desenvolver, verificar tipos, executar testes e gerar o build. O diretório `dist/` contém os arquivos de distribuição. O código deve ser servido por HTTP; abrir diretamente o HTML no sistema de arquivos não reproduz o ambiente esperado.

O pipeline de entrega deve executar as verificações disponíveis antes de publicar uma versão. A existência de testes de software não valida as hipóteses científicas do catálogo.

## Evolução prevista

A ingestão de dados científicos deve ocorrer em uma camada própria, preservando proveniência, versões e unidades. A implementação de SPICE ou processamento de rasters pode exigir ferramentas fora do navegador. Essas dependências só devem ser introduzidas depois de definir o caso de uso e o critério de validação.
