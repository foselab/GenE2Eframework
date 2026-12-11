import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_loginAndVerifyDashboard,
  step2_openCensusSheetSection
} from './UC3_TC1.functions.js';

test.describe('UC3_TC1 - Apertura interfaccia gestione schede censimento con successo', () => {
  test('Apertura interfaccia gestione schede censimento con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3_TC1', 'Apertura interfaccia gestione schede censimento con successo');

    await step1_loginAndVerifyDashboard(page, reporter);
    await step2_openCensusSheetSection(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});