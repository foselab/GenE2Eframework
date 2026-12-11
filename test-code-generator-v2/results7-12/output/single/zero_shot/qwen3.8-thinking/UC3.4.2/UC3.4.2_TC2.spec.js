import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_precondition,
  step2_selectDeleteOperation,
  step3_cancelDeletion
} from './UC3.4.2_TC2.functions.js';

test.describe('UC3.4.2_TC2 - Annullamento eliminazione scheda censimento', () => {
  test('Annullamento eliminazione scheda censimento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.2_TC2', 'Annullamento eliminazione scheda censimento');

    await step1_precondition(page, reporter);
    await step2_selectDeleteOperation(page, reporter);
    await step3_cancelDeletion(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});