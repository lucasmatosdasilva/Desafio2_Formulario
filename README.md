# Desafio 2 — Formulário com Validação

Projeto desenvolvido individualmente para o Desafio 2 do Programa Trilhas, com HTML, CSS e JavaScript.

## Sobre o projeto

A página apresenta um formulário de inscrição com identidade visual própria. A estrutura foi organizada para priorizar a leitura, facilitar o preenchimento e funcionar em computadores, tablets e celulares.

O layout utiliza elementos CSS e tipografia, sem depender de ilustrações ou imagens externas.

## Funcionalidades

- Campos para nome completo, data de nascimento, sexo, CPF, telefone e e-mail.
- Aceite obrigatório dos termos.
- Validação do nome e sobrenome.
- Verificação de data válida e bloqueio de datas futuras.
- Validação dos dígitos verificadores do CPF.
- Máscara automática para CPF e telefone.
- Verificação do formato do e-mail.
- Mensagens de erro próximas aos campos.
- Destaque visual dos campos inválidos.
- Mensagem de confirmação quando os dados passam pelas validações.
- Botão para limpar o formulário.
- Layout responsivo.

## Tecnologias utilizadas

- HTML5: estrutura e semântica da página.
- CSS3: identidade visual, organização dos campos e responsividade.
- JavaScript: máscaras, validações e interações do formulário.

## Como executar

1. Baixe ou extraia os arquivos do projeto.
2. Abra a pasta no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador.

Não é necessário instalar dependências ou executar um servidor.

## Organização dos arquivos

```text
desafio2-formulario-validacao/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Observação

O formulário realiza validações no navegador. Como o desafio não inclui uma API ou banco de dados, os dados não são enviados nem armazenados em um servidor. A mensagem final confirma apenas que as informações passaram pelas validações locais.
