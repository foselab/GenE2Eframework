import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensureLoggedIn, accessSaveModule, verifyInterfaceElements } from './UC4_TC1.functions.js';

test('UC4_TC1 - Apertura modulo SAVE con successo', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4_TC1', 'Apertura modulo SAVE con successo');
  await ensureLoggedIn(page, reporter);
  await accessSaveModule(page, reporter);
  await verifyInterfaceElements(page, reporter);
  reporter.onTestEnd(testInfo, { status: 'passed' });
});