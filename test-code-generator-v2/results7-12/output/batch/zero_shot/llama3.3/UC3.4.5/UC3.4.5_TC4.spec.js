import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndClickDettaglioButton, verifyHierarchy, selectNodeInHierarchy, navigateBackInHierarchy } from './UC3.4.5_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.5_TC4: Navigazione nella gerarchia dei POD e Aree Omogenee', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.5_TC4', 'Navigazione nella gerarchia dei POD e Aree Omogenee');
  await openCensusSheetPageAndClickDettaglioButton(page, reporter);
  await verifyHierarchy(page, reporter);
  await selectNodeInHierarchy(page, reporter);
  await navigateBackInHierarchy(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});