import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3_1, insertValidName, confirmSearch, viewDetails } from './UC3.2.1_TC1.functions.js';

test('UC3.2.1_TC1 - Ricerca scheda censimento per nome con risultati validi', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC1', 'Ricerca scheda censimento per nome con risultati validi');

  await ensurePreconditionUC3_1(page, reporter);
  await insertValidName(page, reporter);
  await confirmSearch(page, reporter);
  await viewDetails(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});