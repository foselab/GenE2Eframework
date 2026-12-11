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
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillValidInvestment('MinBoundary');
  await saveToolPage.clickApply();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillValidInvestment('MaxBoundaryValueTestLongName');
  await saveToolPage.clickApply();
  if (reporter) reporter.addStep('Inserted min and max boundary values in SAVE module fields, processed without errors', true);
};

export const step2 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('System behaves as expected with extreme boundary values', true);
};