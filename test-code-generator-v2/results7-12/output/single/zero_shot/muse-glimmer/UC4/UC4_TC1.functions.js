import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const preconditionUC1 = async (page, reporter) => {
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC1 eseguita con successo', true);
  }
};

export const accessSaveModule = async (page, reporter) => {
  const savePage = new SaveToolPage(page);
  await savePage.open();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La sezione del modulo SAVE viene visualizzata', true);
  }
};

export const verifyInterfaceElements = async (page, reporter) => {
  const savePage = new SaveToolPage(page);
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(savePage.applyButton).toBeVisible({ timeout: 10000 });
  await expect(savePage.backButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tutti gli elementi sono presenti e visibili', true);
  }
};