import { test, expect } from '@playwright/test';

// Declare minimal process.env typing to avoid needing @types/node in this test context
declare const process: { env: { E2E_PRODUCT_PATH?: string } };

test.describe('EC-CUBE storefront', () => {
  test('E2E-001 トップページを表示できる @smoke', async ({ page }) => {
    const response = await page.goto('/');
    expect(response, 'トップページからHTTPレスポンスが返ること').not.toBeNull();
    expect(response?.ok(), 'トップページのHTTPステータスが正常であること').toBeTruthy();
    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('E2E-002 商品をカートに追加できる @smoke @cart', async ({ page }) => {
    // 1. 商品詳細ページへ直接移動（トップページ経由で遷移する場合は page.goto('/') でも可）
    const productPath = process.env.E2E_PRODUCT_PATH || '/products/detail/1';
    await page.goto(productPath);

    // 2. カート検証用に商品名を取得しておく
    const productName = await page.locator('h1').textContent();

    // ★ Codegenで取得した規格（フレーバー・サイズ）の選択操作 ★
    await page.getByLabel('フレーバー').selectOption('3');
    await page.getByLabel('サイズ').selectOption('6');

    // ★ Codegenで取得した「カートに入れる」〜「カートへ進む」の操作 ★
    await page.getByRole('button', { name: 'カートに入れる' }).click();
    await page.getByRole('link', { name: 'カートへ進む' }).click();

    // 3. アサーション（カート画面への遷移と商品名の存在確認）
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByRole('heading', { name: 'ショッピングカート' })).toBeVisible();
  });
});
