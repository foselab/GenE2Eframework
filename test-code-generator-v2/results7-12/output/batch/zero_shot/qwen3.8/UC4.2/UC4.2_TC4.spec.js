import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import {
  navigateToInvestmentsSection,
  openInvestmentForm,
  enterInvalidData,
  attemptConfirmWithInvalidData
} from './UC4.2_TC4.functions.js';

test.describe('UC4.2_TC4: Aggiunta nuovo investimento con dati non validi', () => {
  test('Aggiunta nuovo investimento con dati non validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC4", "Aggiunta nuovo investimento con dati non validi");

    await performValidLogin(page, null);
    await navigateToInvestmentsSection(page, reporter);
    await openInvestmentForm(page, reporter);
    await enterInvalidData(page, reporter);
    await attemptConfirmWithInvalidData(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});