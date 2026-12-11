import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_accessCensusSheetAndOpenDetail,
  step2_verifyGeneralDataAndHierarchy,
  step3_navigateHierarchy
} from './UC3.4.5_TC1.functions.js';

test.describe('UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi', () => {
  test('Visualizzazione dettaglio scheda censimento con dati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.5_TC1', 'Visualizzazione dettaglio scheda censimento con dati validi');

    await step1_accessCensusSheetAndOpenDetail(page, reporter);
    await step2_verifyGeneralDataAndHierarchy(page, reporter);
    await step3_navigateHierarchy(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});