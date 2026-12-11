import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, accessCensusSheetSection, sortByColumn, scrollColumns } from './UC3.1_TC1.functions.js';

test('UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.1_TC1', 'Visualizzazione schede censimento con dati validi e ordinamento');

  await setupPrecondition(page, reporter);
  await accessCensusSheetSection(page, reporter);
  await sortByColumn(page, reporter);
  await scrollColumns(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});