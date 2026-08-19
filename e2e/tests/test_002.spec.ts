import { test, expect } from '@playwright/test';

// Declare minimal process.env typing to avoid needing @types/node in this test context
declare const process: { env: { E2E_PRODUCT_PATH?: string } };


test.describe('EC-CUBE mypage', () => {
  test('E2E-001 ログインできる @login', async ({ page }) => {
    await page.goto('http://localhost:8080/mypage/login');
    await page.getByRole('textbox', { name: 'メールアドレス' }).click();
    await page.getByRole('textbox', { name: 'メールアドレス' }).fill('customer001@example.com');
    await page.getByRole('textbox', { name: 'パスワード' }).click();
    await page.getByRole('textbox', { name: 'パスワード' }).fill('test123456789');
  await page.getByRole('button', { name: 'ログイン' }).click();
  await expect(page.getByRole('link', { name: ' マイページ' })).toBeVisible();
  });
});
