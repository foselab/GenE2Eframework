import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { testUsability } from './UC3_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_TC5: Test di usabilità della sezione schede censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_TC5', 'Test di usabilità della sezione schede censimento');
  await loginWithValidCredentials(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  await testUsability(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});