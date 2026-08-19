import { test, expect } from '@playwright/test';

// Declare minimal process.env typing to avoid needing @types/node in this test context
declare const process: { env: { E2E_PRODUCT_PATH?: string } };

test.describe('EC-CUBE Happy Path', () => {
  test('Front purchase happy path', async ({ page }) => {
    // 1. ログインページを開く
    await page.goto('/mypage/login', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('form[name="login_mypage"]')).toBeVisible();
    await page.locator('input[name="login_email"]').fill('customer001@example.com');
    await page.locator('input[name="login_pass"]').fill('test123456789');
    await page.getByRole('button', { name: 'ログイン' }).click();

    // 2. 商品詳細ページへ移動
    const productPath = process.env.E2E_PRODUCT_PATH || '/products/detail/1';
    await page.goto(productPath, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/products\/detail/);
    await expect(page.locator('h1')).toBeVisible();

    // 3. 規格選択があれば選択する
    const classSelect1 = page.locator('select[name="classcategory_id1"]');
    if (await classSelect1.count() > 0) {
      await classSelect1.selectOption({ index: 1 });
    }
    const classSelect2 = page.locator('select[name="classcategory_id2"]');
    if (await classSelect2.count() > 0) {
      await classSelect2.selectOption({ index: 1 });
    }

    // 4. カートに追加
    const quantity = page.locator('input[name="quantity"]');
    if (await quantity.count() > 0) {
      await quantity.fill('1');
    }
    await page.getByRole('button', { name: /カートに入れる|カートに追加/ }).click();

    // 5. カート画面へ遷移
    await page.getByRole('link', { name: /カートへ進む|カート/ }).first().click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByRole('heading', { name: 'ショッピングカート' })).toBeVisible();

    // 6. 購入手続きへ進む
    await page.getByRole('link', { name: 'レジに進む' }).click();
    await expect(page).toHaveURL(/shopping/);

    // 7. 注文確認へ進む
    await page.locator('button[type="submit"].ec-blockBtn--action').first().click();
    await expect(page).toHaveURL(/shopping\/confirm/);

    // 8. 注文確定
    await page.locator('button[type="submit"].ec-blockBtn--action').last().click();
    await expect(page).toHaveURL(/shopping\/complete/);
    await expect(page.locator('h1')).toBeVisible();
  });
});