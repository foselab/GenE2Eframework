import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const step1_navigateToInvestments = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Sezione investimenti visualizzata correttamente: tab "Step 2 - Investimenti" e pulsante "Aggiungi Investimento" visibili', true);
  }
};

export const step2_clickAddInvestment = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Form di inserimento dati aperto: campo nome investimento visibile', true);
  }
};

export const step3_fillInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  const investmentName = 'Investimento Test UC4.2';
  await saveToolPage.fillValidInvestment(investmentName);
  await expect(saveToolPage.investmentNameInput).toHaveValue(investmentName, { timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Form compilato con nome "${investmentName}" senza errori`, true);
  }
};

export const step4_confirmInvestment = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  const investmentName = 'Investimento Test UC4.2';
  await saveToolPage.clickApply();
  await expect(saveToolPage.page.getByText(investmentName, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Messaggio di conferma visualizzato: investimento "${investmentName}" presente nella lista`, true);
  }
};