import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import {
  navigateToInvestmentsSection,
  openInvestmentForm,
  leaveFieldsEmpty,
  attemptConfirmWithMissingData
} from './UC4.2_TC2.functions.js';

test.describe('UC4.2_TC2: Aggiunta nuovo investimento con dati mancanti', () => {
  test('Aggiunta nuovo investimento con dati mancanti', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC2", "Aggiunta nuovo investimento con dati mancanti");

    await performValidLogin(page, null);
    await navigateToInvestmentsSection(page, reporter);
    await openInvestmentForm(page, reporter);
    await leaveFieldsEmpty(page, reporter);
    await attemptConfirmWithMissingData(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});