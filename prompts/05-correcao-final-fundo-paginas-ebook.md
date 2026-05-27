# Correção final do fundo das páginas

## Objetivo
Remover o fundo branco puro das páginas internas e manter uma aparência editorial mais confortável.

## Ferramenta utilizada
ChatGPT / Codex.

## Quando usar
Na etapa final de revisão visual e preparação para leitura ou impressão/PDF.

## Resultado esperado
Páginas internas com fundo suave, preferencialmente `#F4F7FB`, inclusive no bloco de impressão.

## Prompt
Verifique o CSS do eBook e garanta que as páginas internas usem fundo editorial suave, não branco puro.

Use preferencialmente `#F4F7FB` ou, como alternativa, `#F8FAFC`. Verifique também o bloco `@media print` e substitua qualquer `background-color: white !important` em páginas de impressão por `background-color: #F4F7FB !important`.

Não altere o tamanho da fonte aprovado, não mude imagens e não modifique o conteúdo textual do eBook.
