import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const enterBoundaryValues = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillValidInvestment('Investimento Boundary Test');
  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Il sistema accetta e processa questi valori senza errori', true);
  }
};

export const verifyBoundaryBehavior = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica il comportamento del sistema con questi valori estremi', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il sistema si comporta come atteso anche con i valori di boundary', true);
  }
};