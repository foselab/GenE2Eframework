import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  if (reporter) {
    reporter.addStep('Naviga nella sezione dedicata agli investimenti', true);
  }

  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();

  if (reporter) {
    reporter.addStep('La sezione viene visualizzata correttamente', true);
  }

  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
};

export const openNewInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  if (reporter) {
    reporter.addStep('Clicca sul tasto per aggiungere un nuovo investimento', true);
  }

  await saveToolPage.clickAddInvestment();

  if (reporter) {
    reporter.addStep('Il form di inserimento dati si apre', true);
  }

  await saveToolPage.waitForInvestmentForm();
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
};

export const fillInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  if (reporter) {
    reporter.addStep('Compila il form con tutti i parametri richiesti in modo corretto', true);
  }

  await saveToolPage.fillValidInvestment('Nuovo Investimento');

  if (reporter) {
    reporter.addStep('Il form viene compilato senza errori', true);
  }

  await expect(saveToolPage.investmentNameInput).toHaveValue('Nuovo Investimento', { timeout: 10000 });
};

export const confirmInvestmentAddition = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  if (reporter) {
    reporter.addStep('Conferma l’aggiunta del nuovo investimento', true);
  }

  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di conferma', true);
  }

  await expect(saveToolPage.page.getByText('Nuovo Investimento', { exact: false }).first()).toBeVisible({ timeout: 10000 });
};