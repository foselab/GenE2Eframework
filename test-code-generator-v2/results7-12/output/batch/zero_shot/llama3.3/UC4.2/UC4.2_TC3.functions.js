import { test, expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  await openSaveModule(page, null);
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickStep2Investments();
  if (reporter) {
    reporter.addStep('Navigate to investments section', true);
  }
};

export const addNewInvestment = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  if (reporter) {
    reporter.addStep('Add new investment', true);
  }
};

export const fillInvestmentFormPartially = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.waitForInvestmentForm();
  await saveToolPage.fillInvestmentName('New Investment');
  if (reporter) {
    reporter.addStep('Fill investment form partially', true);
  }
};

export const cancelNewInvestment = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickBack();
  if (reporter) {
    reporter.addStep('Cancel new investment', true);
  }
};