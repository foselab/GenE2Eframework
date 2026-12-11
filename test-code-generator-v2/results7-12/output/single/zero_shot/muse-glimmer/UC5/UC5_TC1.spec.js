import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC1, clickUserIcon, selectItalianLanguage, verifyItalianLanguage } from './UC5_TC1.functions.js';

test('UC5_TC1 - Selezione lingua italiana', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC1', 'Selezione lingua italiana');

  await preconditionUC1(page, reporter);
  await clickUserIcon(page, reporter);
  await selectItalianLanguage(page, reporter);
  await verifyItalianLanguage(page, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});