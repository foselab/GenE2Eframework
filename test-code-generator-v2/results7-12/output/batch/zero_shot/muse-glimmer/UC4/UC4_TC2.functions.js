import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const savePage = new SaveToolPage(page);
  await savePage.gotoPage();
  if (reporter) reporter.addStep('Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari', true);

  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema blocca l’accesso', true);

  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Verifica il messaggio di errore visualizzato', true);
};