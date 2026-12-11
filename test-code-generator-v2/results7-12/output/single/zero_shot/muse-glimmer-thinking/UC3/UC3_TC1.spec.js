import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSheetSection } from './UC3_TC1.functions.js';

test('UC3_TC1 - Apertura interfaccia gestione schede censimento con successo', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_TC1', 'Apertura interfaccia gestione schede censimento con successo');

  await authenticateUser(page, reporter);
  await openCensusSheetSection(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});