# CI e ajustes finais com Codex

## Objetivo
Adicionar validação automatizada com GitHub Actions e documentar o complemento final do processo.

## Ferramenta utilizada
Codex.

## Quando usar
Depois da organização principal do repositório, quando o projeto já contém o app interativo, a versão textual do eBook, os prompts documentados e a documentação do processo.

## Resultado esperado
Um workflow simples de CI para validar instalação, lint e build do app React/Vite em pushes e pull requests para `main`, sem secrets, deploy ou dependência de chave de API.

## Prompt
Complemento importante para a tarefa:

Além da organização já solicitada, inclua também uma configuração de CI com GitHub Actions, sem perder o contexto do desafio da DIO.

O projeto deve continuar alinhado ao desafio "Criando um Ebook com ChatGPT & MidJourney", adaptado para Google AI Studio como ferramenta alternativa de criação visual por IA generativa.

O repositório final deve deixar claro o processo educacional do desafio:

- prompts utilizados;
- imagens/assets do eBook;
- versão textual/documental do eBook;
- app interativo para visualização;
- documentação do processo;
- adaptação MidJourney para Google AI Studio;
- ausência de dados sensíveis;
- validação técnica antes do commit.

Crie `.github/workflows/ci.yml` com um workflow chamado `DIO eBook CI`, executado em pushes e pull requests para `main`.

O CI deve:

- fazer checkout do repositório;
- configurar Node.js;
- instalar dependências com `npm ci` quando houver `package-lock.json` e `npm install` quando não houver;
- executar `npm run lint`;
- executar `npm run build`.

Não adicionar secrets, não adicionar `GEMINI_API_KEY`, não fazer deploy e não modificar o conteúdo aprovado do eBook nem as imagens aprovadas.

Atualize também o README principal com uma seção `CI` explicando que o workflow valida instalação, lint e build sem usar chaves de API nem chamadas externas para geração de conteúdo.
