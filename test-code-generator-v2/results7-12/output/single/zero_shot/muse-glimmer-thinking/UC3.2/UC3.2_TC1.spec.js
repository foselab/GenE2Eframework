import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3, accessSearchSection, insertSearchParameters, executeSearch } from './UC3.2_TC1.functions.js';

test('UC3.2_TC1 - Ricerca con parametri validi', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2_TC1', 'Ricerca con parametri validi');

  await ensurePreconditionUC3(page, reporter);
  await accessSearchSection(page, reporter);
  await insertSearchParameters(page, reporter);
  await executeSearch(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});