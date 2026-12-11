import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Naviga nella sezione dedicata agli investimenti', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickStep2Investments();

  if (reporter) {
    reporter.addStep('La sezione viene visualizzata correttamente', true);
  }

  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
};

export const openInvestmentForm = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto per aggiungere un nuovo investimento', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();

  if (reporter) {
    reporter.addStep('Il form di inserimento dati si apre', true);
  }

  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
};

export const partiallyFillAndCancel = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Compila parzialmente il form e poi clicca su annulla', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillInvestmentName('Investimento Parziale');
  await saveToolPage.clickBack();

  if (reporter) {
    reporter.addStep('Il sistema chiede conferma dell’annullamento', true);
  }

  await expect(saveToolPage.page.getByText(/annull|conferma/i, { exact: false }).first()).toBeVisible({ timeout: 10000 });
};

export const confirmCancellation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l’annullamento', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.page.getByRole('button', { name: /annull|conferma/i, { exact: false } }).first().click();

  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di avvenuto annullamento', true);
  }

  await expect(saveToolPage.page.getByText(/annullat|annullamento/i, { exact: false }).first()).toBeVisible({ timeout: 10000 });
};