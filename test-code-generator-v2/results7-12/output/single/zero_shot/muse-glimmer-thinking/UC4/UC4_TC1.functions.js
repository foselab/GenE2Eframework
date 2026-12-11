import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { ensureNotAuthenticated, insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const ensureLoggedIn = async (page, reporter) => {
  await ensureNotAuthenticated(page, null);
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC1 satisfied: user logged in', true);
  }
};

export const accessSaveModule = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await expect(page).toHaveURL(process.env.E2E_SAVE_URL, { timeout: 10000 });
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('SAVE module section displayed via left menu', true);
  }
};

export const verifyInterfaceElements = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('All interface elements are present and visible', true);
  }
};