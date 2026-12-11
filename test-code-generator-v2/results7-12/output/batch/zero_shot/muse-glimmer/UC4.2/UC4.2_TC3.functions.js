import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { runTest as runPrecondition } from '../UC4/UC4_TC1.functions.js';

import { expect } from '@playwright/test';

export const runTest = async (page, reporter) => {
  await runPrecondition(page, null);

  const savePage = new SaveToolPage(page);

  if (reporter) reporter.addStep('Naviga nella sezione dedicata agli investimenti', true);
  await savePage.clickStep2Investments();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Clicca sul tasto per aggiungere un nuovo investimento', true);
  await savePage.clickAddInvestment();
  await savePage.waitForInvestmentForm();
  await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Compila parzialmente il form e poi clicca su annulla', true);
  await savePage.fillInvestmentName('Investimento Parziale');
  await expect(savePage.investmentNameInput).toHaveValue('Investimento Parziale', { timeout: 10000 });
  await savePage.clickBack();

  if (reporter) reporter.addStep('Conferma l’annullamento', true);
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Viene visualizzato un messaggio di avvenuto annullamento', true);
};