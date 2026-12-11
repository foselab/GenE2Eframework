import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_accessCensusSheetSection,
  step2_sortByColumn,
  step3_scrollHorizontally
} from './UC3.1_TC1.functions.js';

test.describe('UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento', () => {
  test('Visualizzazione schede censimento con dati validi e ordinamento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.1_TC1', 'Visualizzazione schede censimento con dati validi e ordinamento');

    await step1_accessCensusSheetSection(page, reporter);
    await step2_sortByColumn(page, reporter);
    await step3_scrollHorizontally(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});