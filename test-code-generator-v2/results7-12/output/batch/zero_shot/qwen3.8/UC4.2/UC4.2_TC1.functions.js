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

export const fillInvestmentForm = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Compila il form con tutti i parametri richiesti in modo corretto', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillValidInvestment('Investimento Test UC4.2_TC1');

  if (reporter) {
    reporter.addStep('Il form viene compilato senza errori', true);
  }

  await expect(saveToolPage.investmentNameInput).toHaveValue('Investimento Test UC4.2_TC1', { timeout: 10000 });
};

export const confirmInvestmentAddition = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l’aggiunta del nuovo investimento', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di conferma', true);
  }

  await expect(saveToolPage.page.getByText('Investimento Test UC4.2_TC1', { exact: false }).first()).toBeVisible({ timeout: 10000 });
};