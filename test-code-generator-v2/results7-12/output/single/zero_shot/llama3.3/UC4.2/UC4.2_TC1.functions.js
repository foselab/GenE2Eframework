import { openSaveModule, verifySaveModuleInterface } from '../UC4/UC4_TC1.functions.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickStep2Investments();
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Naviga nella sezione dedicata agli investimenti', true);
  }
};

export const clickAddInvestmentButton = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();
  if (reporter) {
    reporter.addStep('Clicca sul tasto per aggiungere un nuovo investimento', true);
  }
};

export const fillInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillValidInvestment('Nuovo Investimento');
  if (reporter) {
    reporter.addStep('Compila il form con tutti i parametri richiesti in modo corretto', true);
  }
};

export const confirmInvestmentAddition = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  await expect(saveToolPage.page.getByText('Nuovo Investimento', { exact: false })).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Conferma l’aggiunta del nuovo investimento', true);
  }
};