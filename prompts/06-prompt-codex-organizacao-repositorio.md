# Organização final do repositório com Codex

## Objetivo
Organizar, limpar, documentar e preparar o commit final do repositório GitHub.

## Ferramenta utilizada
Codex.

## Quando usar
Na etapa final do projeto, depois que os arquivos reais aprovados do eBook foram exportados em ZIP.

## Resultado esperado
Repositório limpo, seguro e documentado, contendo apenas arquivos necessários para a entrega final do desafio.

## Prompt
Atue como agente de organização, limpeza, documentação e preparação de commit para o repositório GitHub do projeto "Agentes de IA Seguros na Prática".

Use o ZIP anexado com os arquivos reais aprovados como fonte oficial. Extraia e analise o ZIP antes de alterar arquivos. Organize o projeto final mantendo apenas arquivos seguros, úteis, públicos e necessários.

Preserve o conteúdo aprovado do eBook, suas imagens finais e a estrutura de 16 páginas. Remova imagens antigas ou não utilizadas, arquivos temporários, logs, builds, `node_modules`, arquivos `.env` reais e qualquer dado sensível.

Crie um README profissional, uma pasta `ebook/` com a versão Markdown do eBook, uma pasta `prompts/` com a documentação dos prompts e `docs/processo-de-criacao.md` com o processo de criação. Atualize `package.json`, `index.html`, `metadata.json`, `.gitignore`, CSS de impressão e textos que afirmem modelos específicos sem comprovação.

Valide ausência de segredos, execute `npm install`, `npm run build` e `npm run lint`. Ao final, prepare commit com a mensagem `Add final DIO eBook project structure`, sem fazer push.
