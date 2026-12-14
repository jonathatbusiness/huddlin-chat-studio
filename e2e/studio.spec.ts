import { test, expect } from '@playwright/test';

test('author, reorder, export and restore a draft', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Project name').fill('ERP Migration');
  const names = ['Orla', 'Liam', 'Ciarán', 'Eabha'];
  const roles = ['Operations Lead', 'Stakeholder', 'Business Analyst', 'Project Manager'];
  for (let index = 2; index < 4; index++) await page.getByRole('button', { name: 'Add participant' }).click();
  for (let index = 0; index < 4; index++) {
    await page.getByLabel('Name', { exact: true }).nth(index).fill(names[index]);
    await page.getByLabel('Professional role').nth(index).fill(roles[index]);
  }
  await page.getByLabel('Viewing as').selectOption({ label: 'Ciarán' });
  await page.getByRole('button', { name: 'Build conversation' }).click();
  await page.getByRole('button', { name: /Orla/ }).first().click();
  await page.getByLabel('Message 1 text').fill('Maeve is off until Monday.\nWho usually approves the exceptions?');
  await page.getByRole('button', { name: /Liam/ }).first().click();
  await page.getByLabel('Message 2 text').fill("She's the only one who knows how it works.");
  await page.getByRole('button', { name: /Ciarán/ }).first().click();
  await page.getByLabel('Message 3 text').fill("And this still hasn't been documented?");
  const handle = page.getByRole('button', { name: 'Drag message 3' });
  const destination = page.getByRole('button', { name: 'Drag message 1' });
  const from = await handle.boundingBox(); const to = await destination.boundingBox();
  if (!from || !to) throw new Error('Drag target unavailable');
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down(); await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 }); await page.mouse.up();
  await expect(page.getByLabel('Message 1 text')).toHaveValue("And this still hasn't been documented?");
  await page.getByRole('button', { name: 'Change direction of message 1' }).click();
  await page.getByLabel('Enable typing indicator').check();
  await page.getByLabel('Participant', { exact: true }).last().selectOption({ label: 'Eabha' });
  await page.getByRole('button', { name: 'Preview artwork' }).click();
  await expect(page.locator('svg[aria-label="SyncSpace conversation artwork"]')).toHaveAttribute('viewBox', '0 0 1080 1080');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  if (!stream) throw new Error('Downloaded PNG unavailable');
  const chunks: Buffer[] = []; for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  const png = Buffer.concat(chunks); expect(png.readUInt32BE(16)).toBe(1080); expect(png.readUInt32BE(20)).toBe(1080);
  await page.getByRole('button', { name: 'Back to editor' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Build conversation' }).click();
  await expect(page.getByLabel('Message 1 text')).toHaveValue("And this still hasn't been documented?");
});
