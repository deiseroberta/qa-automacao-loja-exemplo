# Automação de testes: fluxo de compra da Loja Exemplo

Projeto de portfólio de **Deise Roberta** (QA, CTFL) com testes automatizados em **JavaScript e Playwright**.

A Loja Exemplo é uma loja **fictícia**, criada para este estudo. Ela reproduz o mesmo fluxo do meu estudo de caso manual de um marketplace (busca, filtros, produto e carrinho). Não há vínculo com nenhuma empresa real, e nenhum teste roda contra sites de terceiros.

## O que é testado

| ID | Cenário | Arquivo |
|---|---|---|
| CT01 | Busca por termo válido mostra só produtos relacionados | `tests/busca.spec.js` |
| CT02 | Busca sem resultado mostra mensagem clara | `tests/busca.spec.js` |
| CT03 | Filtro de preço mantém os itens dentro da faixa | `tests/busca.spec.js` |
| CT04 | Ordenação por menor preço fica em ordem crescente | `tests/busca.spec.js` |
| CT05 | Página do produto mostra nome, preço e botão de compra | `tests/carrinho.spec.js` |
| CT08 | Adicionar ao carrinho lista o item | `tests/carrinho.spec.js` |
| CT09 | Alterar a quantidade para 2 atualiza o total | `tests/carrinho.spec.js` |
| — | Remover o único item zera o total | `tests/carrinho.spec.js` |
| CT10 | No celular (Pixel 5), o botão Finalizar compra pode ser clicado | `tests/mobile.spec.js` |

## Os testes encontram bugs?

A loja tem um **modo com bugs** (`?bugs=1`) com dois defeitos de propósito:

- **BUG-01:** o total do carrinho não acompanha a quantidade.
- **BUG-02:** no celular, o rodapé fica na frente do botão Finalizar compra.

| Execução | Resultado |
|---|---|
| Loja correta (`npm test`) | 9 de 9 testes passam |
| Loja com bugs (`npm run test:bugs`) | 7 passam e 2 falham: CT09 (total R$ 149,90 em vez de R$ 299,80) e CT10 (o rodapé bloqueia o clique) |

Isso mostra que os testes não só passam: eles falham quando o produto quebra.

## Boas práticas usadas

- **Page Object** (`pages/LojaPage.js`) para concentrar seletores e ações.
- Seletores estáveis: `getByTestId`, `getByRole` e `getByLabel`.
- Dois projetos no Playwright: **computador** e **celular**.
- Captura de tela e trace somente quando um teste falha.
- Servidor local sem dependências (`server.js`), iniciado pelo próprio Playwright.
- **CI** com GitHub Actions (`.github/workflows/playwright.yml`), que publica o relatório HTML.

## Como rodar

Requisito: Node.js 18 ou mais novo.

```bash
npm install
npx playwright install chromium
npm test            # loja correta
npm run test:bugs   # loja com os dois bugs
npm run report      # abre o relatório HTML
```

Para ver a loja no navegador: `node server.js` e acesse http://localhost:3000 (ou http://localhost:3000/?bugs=1).

## Estrutura

```
app/index.html            Loja Exemplo (fictícia)
server.js                 Servidor local para os testes
pages/LojaPage.js         Page Object
tests/*.spec.js           Testes
playwright.config.js      Projetos computador e celular
.github/workflows/        Execução automática no GitHub
```
