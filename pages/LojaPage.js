// Page Object: concentra seletores e ações da Loja Exemplo.
const { expect } = require('@playwright/test');

class LojaPage {
  constructor(page) {
    this.page = page;
    this.campoBusca = page.getByTestId('campo-busca');
    this.produtos = page.getByTestId('produto');
    this.precos = page.getByTestId('preco');
    this.semResultados = page.getByTestId('sem-resultados');
    this.precoMin = page.getByLabel('Preço mínimo');
    this.precoMax = page.getByLabel('Preço máximo');
    this.ordenar = page.getByLabel('Ordenar por');
    this.adicionarCarrinho = page.getByTestId('adicionar-carrinho');
    this.total = page.getByTestId('total');
    this.quantidade = page.getByTestId('quantidade');
    this.finalizar = page.getByTestId('finalizar-compra');
  }

  async abrir() {
    const comBugs = process.env.BUGS === '1' ? '?bugs=1' : '';
    await this.page.goto('/' + comBugs);
  }

  async buscar(termo) {
    await this.campoBusca.fill(termo);
    await this.campoBusca.press('Enter');
  }

  async filtrarPreco(min, max) {
    await this.precoMin.fill(String(min));
    await this.precoMax.fill(String(max));
    await this.page.getByRole('button', { name: 'Aplicar' }).click();
  }

  async precosExibidos() {
    const textos = await this.precos.allTextContents();
    return textos.map((t) => parseFloat(t.replace('R$', '').replace('.', '').replace(',', '.')));
  }

  async abrirProduto(nome) {
    await this.produtos.filter({ hasText: nome }).getByRole('button', { name: 'Ver produto' }).click();
  }

  async adicionarAoCarrinho(nome) {
    await this.abrirProduto(nome);
    await this.adicionarCarrinho.click();
    await expect(this.page.getByTestId('tela-carrinho')).toBeVisible();
  }
}

module.exports = { LojaPage };
