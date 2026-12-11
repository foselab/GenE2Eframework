import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import {
  navigateToInvestmentsSection,
  openNewInvestmentForm,
  fillInvestmentForm,
  confirmInvestmentAddition
} from './UC4.2_TC1.functions.js';

test.describe('UC4.2_TC1: Aggiunta nuovo investimento con dati validi', () => {
  test('Aggiunta nuovo investimento con dati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");

    await performLogin(page, null);

    await navigateToInvestmentsSection(page, reporter);

    await openNewInvestmentForm(page, reporter);

    await fillInvestmentForm(page, reporter);

    await confirmInvestmentAddition(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});