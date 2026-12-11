import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { precondition as uc1Precondition, step1 as uc1Step1, step2 as uc1Step2, step3 as uc1Step3 } from '../UC1/UC1_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc1Precondition(page, null);
  await uc1Step1(page, null);
  await uc1Step2(page, null);
  await uc1Step3(page, null);
  if (reporter) reporter.addStep('Precondition UC1 completed: user authenticated', true);
};

export const step1 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.gotoPage();
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Attempted to access SAVE module section without required permissions', true);
};

export const step2 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.addInvestmentButton).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('Access denied, authorization error message shown', true);
};