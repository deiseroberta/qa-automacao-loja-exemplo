const { test, expect } = require('@playwright/test');
const { LojaPage } = require('../pages/LojaPage');

test.describe('Busca e filtros', () => {
  let loja;
  test.beforeEach(async ({ page }) => {
    loja = new LojaPage(page);
    await loja.abrir();
  });

  test('CT01 - busca por termo válido mostra só produtos relacionados', async () => {
    await loja.buscar('bluetooth');
    await expect(loja.produtos).toHaveCount(4);
    for (const nome of await loja.produtos.locator('h2').allTextContents()) {
      expect(nome.toLowerCase()).toContain('bluetooth');
    }
  });

  test('CT02 - busca sem resultado mostra mensagem clara', async () => {
    await loja.buscar('xqzwvt');
    await expect(loja.produtos).toHaveCount(0);
    await expect(loja.semResultados).toHaveText('Nenhum produto encontrado para "xqzwvt".');
  });

  test('CT03 - filtro de preço mantém itens dentro da faixa', async () => {
    await loja.filtrarPreco(100, 200);
    const precos = await loja.precosExibidos();
    expect(precos.length).toBeGreaterThan(0);
    for (const preco of precos) {
      expect(preco).toBeGreaterThanOrEqual(100);
      expect(preco).toBeLessThanOrEqual(200);
    }
  });

  test('CT04 - ordenação por menor preço fica em ordem crescente', async () => {
    await loja.ordenar.selectOption('menor');
    const precos = await loja.precosExibidos();
    expect(precos).toEqual([...precos].sort((a, b) => a - b));
  });
});
