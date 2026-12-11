import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, verifyCensusSheetListVisible, clickActionsAndVerifyPalette } from './UC3.4_TC1.functions.js';

test('UC3.4_TC1 - Visualizzazione azioni disponibili sulla scheda censimento', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC1', 'Visualizzazione azioni disponibili sulla scheda censimento');

  await preconditionUC3(page, null);
  await verifyCensusSheetListVisible(page, reporter);
  await clickActionsAndVerifyPalette(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});