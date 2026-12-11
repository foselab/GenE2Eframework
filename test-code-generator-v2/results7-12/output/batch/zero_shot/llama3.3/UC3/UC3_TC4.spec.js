import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { verifyAllElementsPresent } from './UC3_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_TC4: Verifica della presenza di tutti gli elementi nella sezione schede censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_TC4', 'Verifica della presenza di tutti gli elementi nella sezione schede censimento');
  await loginWithValidCredentials(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  await verifyAllElementsPresent(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});