import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();

  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La sezione Investimenti del modulo SAVE è visualizzata', true);
  }
};

export const openNewInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();

  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il form di inserimento del nuovo investimento è aperto', true);
  }
};

export const fillInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  await saveToolPage.fillValidInvestment('Nuovo Investimento');

  await expect(saveToolPage.investmentNameInput).toHaveValue('Nuovo Investimento', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il nome del nuovo investimento è compilato nel form', true);
  }
};

export const confirmInvestmentAddition = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  await saveToolPage.clickApply();

  await expect.poll(() => saveToolPage.isInvestmentVisible('Nuovo Investimento'), { timeout: 20000 }).toBe(true);

  if (reporter) {
    reporter.addStep('Il nuovo investimento è presente nell\'elenco dopo la conferma', true);
  }
};
