import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import {
  navigateToInvestmentsSection,
  openInvestmentForm,
  enterBoundaryData,
  confirmBoundaryInvestment
} from './UC4.2_TC5.functions.js';

test.describe('UC4.2_TC5: Boundary test: aggiunta di un investimento con dati al limite dei campi', () => {
  test('Boundary test: aggiunta di un investimento con dati al limite dei campi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC5", "Boundary test: aggiunta di un investimento con dati al limite dei campi");

    await performValidLogin(page, null);
    await navigateToInvestmentsSection(page, reporter);
    await openInvestmentForm(page, reporter);
    await enterBoundaryData(page, reporter);
    await confirmBoundaryInvestment(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});