# Como contribuir

Contribuições de interface, acessibilidade, testes, documentação e rastreabilidade científica são bem-vindas.

## Fluxo de trabalho

1. Abra uma issue com o problema, o comportamento esperado ou a evidência que deseja incorporar.
2. Crie uma branch com uma mudança bem delimitada.
3. Implemente a alteração e atualize a documentação correspondente.
4. Execute `npm run check`, `npm run test` e `npm run build`.
5. Abra um pull request explicando o efeito da mudança e as verificações realizadas.

## Dados e afirmações científicas

Novos valores precisam de fonte primária, produto, versão, unidade, escala e interpretação. Use a ficha em [fontes](./docs/fontes.md). Identifique parâmetros de demonstração e mantenha as limitações visíveis nos relatórios.

Uma mudança no cálculo deve explicar como afeta a decisão. Acrescente testes para restrições, fronteiras e regressões relevantes. Não converta índices relativos em grandezas físicas sem um modelo documentado.

## Interface e texto

Use português claro, preserve a navegação por teclado e verifique a experiência em telas menores. Evite jargão desnecessário e não use travessões nos textos do produto. Mantenha observações científicas perto da informação a que se referem.

## Conteúdo do repositório

Não envie credenciais, conversas privadas, gravações pessoais ou arquivos científicos sem proveniência e condições de uso conhecidas. Para uma demonstração reproduzível, prefira recortes pequenos com metadados e referências ao acervo original.
