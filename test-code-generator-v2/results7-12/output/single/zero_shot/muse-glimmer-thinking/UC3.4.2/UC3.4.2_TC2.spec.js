import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectDeleteOperation, cancelDeletion } from './UC3.4.2_TC2.functions.js';

test('UC3.4.2_TC2 - Annullamento eliminazione scheda censimento', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC2', 'Annullamento eliminazione scheda censimento');

  await preconditionUC3(page, null);
  await selectDeleteOperation(page, reporter);
  await cancelDeletion(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});