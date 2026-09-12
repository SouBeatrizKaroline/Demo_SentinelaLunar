# Metodologia

## Pergunta de trabalho

Com as capacidades declaradas para uma missão, qual região merece investigação e quais condições ainda precisam ser resolvidas?

A SENTINELA organiza essa pergunta em três partes: interesse do recurso, capacidade de investigar e condições para um eventual teste de extração. O MVP demonstra o processo de comparação. A validação científica exige observações e requisitos que ainda não integram o motor.

## Entradas

| Entrada | Significado no MVP | O que não representa |
| --- | --- | --- |
| Recurso | Água, produção de oxigênio ou terras raras. | Inventário completo de materiais lunares. |
| Objetivo | Pesquisa ou teste de extração. | Autorização para executar uma missão. |
| Região | Área de interesse com contexto e referências. | Local de pouso ou polígono de jazida validado. |
| Energia | Orçamento relativo de 0 a 100. | Potência em watts, energia em kWh ou produção solar calculada. |
| Capacidade de terreno | Índice relativo de 0 a 100. | Declividade em graus ou especificação de um veículo real. |
| Data | Referência para nomear e documentar o cenário. | Efeméride ou previsão operacional. |

Os parâmetros numéricos das regiões são hipóteses de demonstração. Não foram extraídos de rasters, convertidos de medições orbitais nem calibrados contra missões.

## Regras de decisão

O motor é determinístico: uma configuração idêntica produz um resultado idêntico. Os parâmetros demonstrativos permitem observar como preferências e restrições alteram a comparação.

O resultado deve ser lido nesta ordem:

1. Verificar se há restrições de energia ou terreno no cenário.
2. Examinar a relação entre o recurso escolhido e o contexto da região.
3. Ler a prioridade relativa como apoio à comparação.
4. Identificar a próxima informação necessária.

Uma região com maior interesse não deve receber tratamento de operação liberada quando a missão não atende às restrições. Quando o objetivo é extração, o resultado permanece condicionado a caracterização e ensaios reais, mesmo com capacidades simuladas elevadas.

Pontuações não são probabilidades de encontrar minério, níveis de confiança estatística, rendimento metalúrgico ou estimativa de retorno financeiro. Aumentar um controle demonstra uma hipótese; não acrescenta evidência científica à região.

### Cálculo da versão 0.1.0

Antes da pontuação, o motor verifica três condições: associação do recurso no catálogo, orçamento de energia e capacidade de terreno. Se alguma falhar, retorna **Fora do cenário** e índice zero. A falta de associação no catálogo não prova a ausência do recurso na região.

Para os locais que atendem às condições:

```text
demanda = energia da região + adicional do objetivo
folga energética = energia disponível - demanda
folga de terreno = capacidade de terreno - dificuldade da região
adequação de cada capacidade = min(100, 50 + folga)
```

| Objetivo | Interesse científico | Adequação energética | Adequação de terreno | Adicional de demanda |
| --- | --- | --- | --- | --- |
| Pesquisa | 60% | 25% | 15% | 0 pontos |
| Teste de extração | 35% | 40% | 25% | 15 pontos |

O índice final é a soma ponderada, arredondada para o inteiro mais próximo. Folgas menores que 10 pontos produzem **Condicionado**. Todo teste de extração recebe essa condição, independentemente do índice, porque exige validação física. Os limiares e pesos são escolhas demonstrativas, sem calibração científica.

### Catálogo demonstrativo

Todos os valores desta tabela são índices ilustrativos de 0 a 100.

| Região | Demanda energética de pesquisa | Dificuldade de terreno | Interesse científico |
| --- | --- | --- | --- |
| Mare Tranquillitatis | 45 | 25 | 82 |
| Oceanus Procellarum | 50 | 35 | 77 |
| Planalto de Aristarchus | 60 | 58 | 88 |
| Cratera Cabeus | 82 | 78 | 92 |
| Procellarum KREEP Terrane | 65 | 48 | 85 |

As definições e regras executáveis estão em [src/domain.ts](../src/domain.ts). Mudanças nesse arquivo devem ser acompanhadas pela atualização desta documentação.

## Separação entre fonte e cenário

| Camada | Exemplo | Tratamento |
| --- | --- | --- |
| Referência publicada | Documentação de um instrumento ou resultado de missão. | Link para a fonte e explicação de seu alcance. |
| Interpretação | Por que aquele contexto merece investigação. | Formulação limitada ao que a fonte permite sustentar. |
| Premissa de cenário | Capacidade relativa disponível para um teste. | Valor demonstrativo e ajustável. |
| Resultado | Prioridade e restrições dentro do cenário. | Recalculado a partir das premissas. |

Indícios de hidrogênio não equivalem automaticamente a gelo recuperável. Abundância estimada de TiO₂ não equivale a rendimento de oxigênio. Contexto KREEP não comprova uma reserva de terras raras. Essas diferenças precisam permanecer explícitas em qualquer relatório.

## Mapa e tempo

O mapa é uma representação esquemática para navegação. Posição dos marcadores, coordenadas de referência e aparência visual não sustentam cálculo de distância, declividade, rota ou área de extração.

A data não altera fisicamente as propriedades de uma região no MVP. Uma futura recomendação temporal precisará combinar geometria solar, terreno, linha de visada, armazenamento de energia, instrumentos e limites térmicos. O sistema [SPICE, do NASA/JPL NAIF](https://naif.jpl.nasa.gov/naif/), é uma referência para essa evolução, sem integração nesta versão.

## Critério para incorporar uma medição real

Cada nova observação deve registrar instituição, instrumento, identificador do produto, versão, data de observação, coordenadas, sistema de referência, resolução, unidade, tratamento aplicado e incerteza. Também deve indicar se o valor corresponde a um pixel, recorte, estatística regional ou inferência de modelo.

A inclusão de uma observação não valida automaticamente a regra que a utiliza. Essa regra precisa de justificativa técnica e avaliação separada.

## Limites de uso

O MVP apoia aprendizado, concepção e discussão de pesquisa. Ainda não calcula volumes de recursos, viabilidade econômica, janelas de pouso, radiação local, trajetórias de robôs, balanço térmico ou rendimento de processamento. Os relatórios exportados devem preservar essa caracterização.
