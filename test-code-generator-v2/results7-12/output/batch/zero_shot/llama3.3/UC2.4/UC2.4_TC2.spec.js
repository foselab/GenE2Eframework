import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import { selectSingleCity, verifyErrorDisplayed } from './UC2.4_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.4_TC2: Selezione di un solo comune per benchmarking', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.4_TC2', 'Selezione di un solo comune per benchmarking');
  await loginWithValidCredentials(page, null);
  await selectSingleCity(page, reporter);
  await verifyErrorDisplayed(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});