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

export const fillInvestmentFormWithBoundaryData = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.waitForInvestmentForm();
  await saveToolPage.fillInvestmentName('Boundary Data'.repeat(10));
  if (reporter) {
    reporter.addStep('Fill investment form with boundary data', true);
  }
};

export const confirmNewInvestmentWithBoundaryData = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  if (reporter) {
    reporter.addStep('Confirm new investment with boundary data', true);
  }
};