# Validação do MVP

Verificações realizadas em 11 de setembro de 2026.

## Regras e distribuição

- 20 testes automatizados do motor de cenários aprovados.
- TypeScript sem erros de compilação.
- Versão de produção gerada com Vite.
- Auditoria de dependências sem vulnerabilidades reportadas na data da verificação.

## Experiência no navegador

A navegação foi verificada em Chromium, incluindo os seguintes percursos:

- Catálogo inicial com cinco regiões e controles sincronizados.
- Filtros de água e terras raras selecionando a região correspondente.
- Alteração de energia e capacidade de terreno refletida na decisão.
- Teste de extração permanecendo condicionado a confirmação.
- Data alterando o relatório, sem modificar a pontuação.
- Salvamento e restauração do cenário após recarga.
- Download do relatório Markdown com região, data e fontes.
- Troca de regiões na comparação, limitada a três escolhas.
- Busca de fontes, estado sem resultados e limpeza da busca.
- Página de método e fechamento do guia pela tecla Escape.
- Zoom, restauração e rotação do globo pelo teclado.
- Navegação móvel em 390 px e ausência de overflow em 320 px.
- Nenhum erro de execução capturado durante os percursos.

As verificações de software não constituem validação científica dos parâmetros. Não foram realizados testes com equipamentos espaciais, ingestão de rasters, medições locais ou cálculo de efemérides.
