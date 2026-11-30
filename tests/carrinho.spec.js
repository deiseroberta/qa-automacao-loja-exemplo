const { test, expect } = require('@playwright/test');
const { LojaPage } = require('../pages/LojaPage');

test.describe('Produto e carrinho', () => {
  let loja;
  test.beforeEach(async ({ page }) => {
    loja = new LojaPage(page);
    await loja.abrir();
  });

  test('CT05 - página do produto mostra nome, preço e botão de compra', async ({ page }) => {
    await loja.abrirProduto('Fone Bluetooth Aurora');
    await expect(page.getByTestId('produto-nome')).toHaveText('Fone Bluetooth Aurora');
    await expect(page.getByTestId('produto-preco')).toHaveText('R$ 149,90');
    await expect(loja.adicionarCarrinho).toBeEnabled();
  });

  test('CT08 - adicionar ao carrinho lista o item', async ({ page }) => {
    await loja.adicionarAoCarrinho('Fone Bluetooth Aurora');
    await expect(page.getByTestId('item-carrinho')).toHaveCount(1);
    await expect(loja.total).toHaveText('R$ 149,90');
  });

  test('CT09 - alterar a quantidade para 2 atualiza o total', async ({ page }) => {
    await loja.adicionarAoCarrinho('Fone Bluetooth Aurora');
    await page.getByRole('button', { name: 'Aumentar quantidade' }).click();
    await expect(loja.quantidade).toHaveText('2');
    await expect(loja.total).toHaveText('R$ 299,80');
  });

  test('remover o único item zera o total', async ({ page }) => {
    await loja.adicionarAoCarrinho('Fone com Fio Básico');
    await page.getByRole('button', { name: 'Diminuir quantidade' }).click();
    await expect(page.getByTestId('item-carrinho')).toHaveCount(0);
    await expect(loja.total).toHaveText('R$ 0,00');
  });
});
