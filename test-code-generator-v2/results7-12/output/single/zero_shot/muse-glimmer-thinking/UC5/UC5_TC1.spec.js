import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensureAuthenticated, clickUserIcon, selectItalianLanguage, verifyItalianPortal } from './UC5_TC1.functions.js';

test('UC5_TC1 - Selezione lingua italiana', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC1', 'Selezione lingua italiana');
  await ensureAuthenticated(page, reporter);
  await clickUserIcon(page, reporter);
  await selectItalianLanguage(page, reporter);
  await verifyItalianPortal(page, reporter);
  reporter.onTestEnd(testInfo, { status: 'passed' });
});