import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const performCommonOperations = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Esegui una serie di operazioni comuni all’interno del modulo SAVE', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillValidInvestment('Investimento Test Usabilità');
  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Le operazioni vengono eseguite senza difficoltà', true);
  }
};

export const evaluateUsability = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Valuta la chiarezza e l’accessibilità delle funzionalità', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tutte le funzioni sono facilmente accessibili e comprensibili', true);
  }
};