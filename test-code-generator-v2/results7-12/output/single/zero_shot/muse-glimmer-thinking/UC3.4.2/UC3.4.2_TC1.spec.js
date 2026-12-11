import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectDeletionOperation, confirmDeletion } from './UC3.4.2_TC1.functions.js';

test('UC3.4.2_TC1 - Elimina scheda censimento con conferma', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC1', 'Elimina scheda censimento con conferma');

  await preconditionUC3(page, null);
  await selectDeletionOperation(page, reporter);
  await confirmDeletion(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});