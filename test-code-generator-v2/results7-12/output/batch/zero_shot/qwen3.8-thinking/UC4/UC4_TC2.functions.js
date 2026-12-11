import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const precondition_login = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema con credenziali valide', true);
  }
};

export const step1_tryAccessSave = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.gotoPage();
  if (reporter) {
    reporter.addStep('Tentato accesso alla sezione SAVE senza i permessi necessari', true);
  }
};

export const step2_verifyAccessBlocked = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).not.toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema blocca l\'accesso: gli elementi del modulo SAVE non sono visibili', true);
  }
};