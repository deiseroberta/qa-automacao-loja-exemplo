const { test, expect } = require('@playwright/test');
const { LojaPage } = require('../pages/LojaPage');

// Este arquivo roda no projeto "celular" (veja playwright.config.js).
test('CT10 - no celular, o botão Finalizar compra pode ser clicado', async ({ page }) => {
  const loja = new LojaPage(page);
  await loja.abrir();
  await loja.adicionarAoCarrinho('Fone Bluetooth Sport');
  await loja.finalizar.scrollIntoViewIfNeeded();
  await expect(loja.finalizar).toBeVisible();
  // trial: true confere se o clique chegaria ao botão, sem nada por cima, e não clica de fato.
  await loja.finalizar.click({ trial: true, timeout: 3000 });
});
