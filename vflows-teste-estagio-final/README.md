# Desafio VFlows — Cadastro de Fornecedor (Entrega de Exemplo)

Projeto criado para replicar o modelo solicitado no repositório **VFLOWS/Teste-Estagio**.
Implementação feita usando HTML, CSS, JavaScript (ES6) e jQuery, e integrando estilos do Style Guide Fluig.

## O que está implementado
- Formulário de cadastro de fornecedor (razão social, nome fantasia, CNPJ, CEP, endereço, município, estado, número, complemento, bairro, contato, telefone e e-mail).
- Busca de endereço por CEP (ViaCEP) — popula automaticamente os campos de endereço, bairro, município e estado.
- Tabela dinâmica de produtos: adicionar/remover linhas; cálculo automático de valor total por item e soma total.
- Upload de anexos (em memória): armazenados temporariamente em `sessionStorage` e listados com opções de visualizar/download e remover.
- Modal de loading ao clicar em **Salvar Fornecedor** e geração do JSON final (mostrado no console e disponível para download).
- Estrutura "component-based" leve (templates em `components/` e módulos JS separados em `js/`).
- Uso de recursos visuais do Fluig Style Guide (linkados remotamente) e ícones simples.

## Como rodar
1. Extraia o arquivo ZIP em seu computador.
2. Abra `src/index.html` em um navegador moderno (recomendado Chrome ou Firefox).
3. Alternativamente, rode um servidor local (ex: `npx http-server src` ou `python -m http.server` a partir da pasta `src`). Algumas chamadas (download automático) funcionam melhor via servidor HTTP.

## Observações técnicas
- Por simplicidade e compatibilidade com as orientações do repositório, não foi usado React ou Node.
- O projeto usa jQuery (3.5.1) — conforme orientação do teste.
- Endpoints externos utilizados:
  - Style Guide Fluig (CSS/JS): https://style.fluig.com
  - ViaCEP para lookup de CEP: https://viacep.com.br

## Estrutura de pastas
- `src/` - arquivos do projeto (HTML, CSS, JS)
  - `components/` - templates HTML reutilizáveis
  - `js/` - scripts organizados por responsabilidade
  - `styles/` - CSS do projeto
- `docs/` - PDF de modelo enviado pelo usuário

## Contato
Se desejar alguma alteração visual, funcional ou quer que eu ajuste algo para ficar *idêntico* ao layout original, responda aqui descrevendo o ajuste que quer.
