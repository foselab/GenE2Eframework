import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPageWithSpecialChars, verifyCensusSheetPageOpenedWithSpecialChars } from './UC3_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_TC3: Selezione della sezione tramite menù laterale con caratteri speciali nel percorso', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_TC3', 'Selezione della sezione tramite menù laterale con caratteri speciali nel percorso');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPageWithSpecialChars(page, reporter);
  await verifyCensusSheetPageOpenedWithSpecialChars(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});