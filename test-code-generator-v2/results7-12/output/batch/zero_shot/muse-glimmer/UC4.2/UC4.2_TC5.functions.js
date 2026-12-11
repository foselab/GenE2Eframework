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

  if (reporter) reporter.addStep('Inserisci dati esattamente al limite dei campi (es. numero massimo di caratteri)', true);
  const boundaryName = 'A'.repeat(100);
  await savePage.fillInvestmentName(boundaryName);
  await expect(savePage.investmentNameInput).toHaveValue(boundaryName, { timeout: 10000 });

  if (reporter) reporter.addStep('Conferma l’aggiunta del nuovo investimento', true);
  await savePage.clickApply();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  const visible = await savePage.isInvestmentVisible(boundaryName);
  await expect(visible).toBeTruthy();
  if (reporter) reporter.addStep('Viene visualizzato un messaggio di conferma o di errore a seconda della validità dei dati', true);
};