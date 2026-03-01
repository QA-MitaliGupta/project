
import { test, expect } from '@playwright/test';
import { join } from 'path';
import fs from 'fs';
 
test('custom login form - success scenario', async ({ page }) => {
  const filePath = join(__dirname, '..', 'login.html');
  const fileUrl = 'file://' + filePath;
 
  await page.goto(fileUrl);
 
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password');
  await page.click('button');
 
  await expect(page.locator('#message')).toBeVisible();
  await expect(page.locator('#message')).toHaveText('Login successful!');
});
 
 