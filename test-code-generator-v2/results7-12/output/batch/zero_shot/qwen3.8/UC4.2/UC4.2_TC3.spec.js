import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import {
  navigateToInvestmentsSection,
  openInvestmentForm,
  partiallyFillAndCancel,
  confirmCancellation
} from './UC4.2_TC3.functions.js';

test.describe('UC4.2_TC3: Aggiunta nuovo investimento e annullamento', () => {
  test('Aggiunta nuovo investimento e annullamento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC3", "Aggiunta nuovo investimento e annullamento");

    await performValidLogin(page, null);
    await navigateToInvestmentsSection(page, reporter);
    await openInvestmentForm(page, reporter);
    await partiallyFillAndCancel(page, reporter);
    await confirmCancellation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});