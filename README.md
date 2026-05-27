# Agentes de IA Seguros na Prática

EBook técnico introdutório sobre como estruturar sistemas agênticos com LLMs, APIs, automação e camadas de segurança.

Este projeto foi desenvolvido como parte do desafio da DIO "Criando um Ebook com ChatGPT & MidJourney".

Como o MidJourney exige assinatura paga, este projeto mantém a proposta educacional do desafio, mas utiliza o Google AI Studio como ferramenta alternativa de criação com IA generativa. A adaptação preserva o objetivo principal: criar um eBook com apoio de IA, documentando prompts, processo criativo, imagens e entrega final.

## Objetivo

Ajudar iniciantes a entenderem, de forma prática e organizada, como agentes de IA podem ser pensados como sistemas conectados a LLMs, APIs, automações e camadas de segurança.

## Público-alvo

- Estudantes de tecnologia
- Desenvolvedores iniciantes em IA generativa
- Pessoas interessadas em automação, APIs e segurança aplicada a agentes de IA
- Participantes de desafios educacionais que desejam documentar um processo criativo com IA

## Estrutura do eBook

- Página 1: Capa
- Página 2: Apresentação
- Capítulo 1: O que são agentes de IA na prática
- Capítulo 2: Do prompt ao sistema agêntico
- Capítulo 3: Como LLMs, APIs e automações se conectam
- Capítulo 4: Segurança em agentes de IA
- Capítulo 5: Um modelo simples de arquitetura para iniciantes
- Conclusão
- Créditos e ferramentas

## Ferramentas utilizadas

- Google AI Studio: geração e refinamento do conteúdo e das imagens
- ChatGPT: estruturação, revisão e planejamento do projeto
- React + Vite: visualização interativa do eBook
- TypeScript: organização do código da aplicação
- Tailwind CSS: composição visual da interface
- GitHub: publicação e documentação do projeto

## Estrutura do repositório

```text
.
├── README.md
├── package.json
├── index.html
├── vite.config.ts
├── tsconfig.json
├── .gitignore
├── metadata.json
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── data.ts
│   ├── types.ts
│   ├── index.css
│   ├── assets/
│   │   └── images/
│   │       ├── ebook-cover.png
│   │       ├── agent-concept.png
│   │       ├── integration-flow.png
│   │       └── security-layers.png
│   └── components/
├── ebook/
├── prompts/
└── docs/
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Para gerar uma versão de produção:

```bash
npm run build
npm run preview
```

## Como acessar o conteúdo textual

A versão textual/documental do eBook está disponível em:

- `ebook/agentes-ia-seguros-na-pratica.md`

Essa versão foi extraída do conteúdo usado pela aplicação interativa.

## CI

Este projeto possui um workflow simples de GitHub Actions para validar instalação, lint e build do app React/Vite antes de alterações serem integradas.

O CI não utiliza chaves de API nem executa chamadas externas para geração de conteúdo. Ele apenas valida a integridade técnica do projeto.

## Pasta de prompts

A pasta `prompts/` documenta as etapas de criação e correção do eBook com IA generativa, incluindo prompts usados no Google AI Studio, no ChatGPT e no Codex para organização final do repositório.

Quando o texto exato de prompts anteriores não estava disponível no ZIP original, os arquivos registram uma versão documentada fiel ao processo descrito, sem afirmar que são transcrições literais.

## Segurança e publicação

Este repositório não deve conter chaves de API, tokens, senhas, arquivos `.env` reais ou qualquer dado sensível. Arquivos locais sensíveis devem permanecer protegidos pelo `.gitignore`.

O app final é um leitor interativo estático do eBook e não exige chave de API para leitura.

## Autor

Thiago Schoingele

## Status do projeto

Projeto final organizado para entrega educacional no desafio da DIO, com conteúdo, imagens, prompts, documentação e aplicação interativa preparados para publicação no GitHub.
