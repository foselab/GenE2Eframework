import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_precondition,
  step2_selectDeleteOperation,
  step3_confirmDelete
} from './UC3.4.2_TC1.functions.js';

test.describe('UC3.4.2_TC1 - Elimina scheda censimento con conferma', () => {
  test('Elimina scheda censimento con conferma', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.2_TC1', 'Elimina scheda censimento con conferma');

    await step1_precondition(page, reporter);
    await step2_selectDeleteOperation(page, reporter);
    await step3_confirmDelete(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});