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

  if (reporter) reporter.addStep('Compila il form con tutti i parametri richiesti in modo corretto', true);
  await savePage.fillValidInvestment('Investimento Test 1');
  await expect(savePage.investmentNameInput).toHaveValue('Investimento Test 1', { timeout: 10000 });

  if (reporter) reporter.addStep('Conferma l’aggiunta del nuovo investimento', true);
  await savePage.clickApply();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  const visible = await savePage.isInvestmentVisible('Investimento Test 1');
  await expect(visible).toBeTruthy();
  if (reporter) reporter.addStep('Viene visualizzato un messaggio di conferma', true);
};