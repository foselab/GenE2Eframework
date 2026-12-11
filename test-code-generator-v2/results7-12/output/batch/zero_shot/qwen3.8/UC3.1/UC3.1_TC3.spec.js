import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSection, sortTableByMultipleColumns } from './UC3.1_TC3.functions.js';

test.describe('UC3.1_TC3: Visualizzazione schede censimento con ordinamento su più colonne', () => {
  test('Visualizzazione schede censimento con ordinamento su più colonne', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC3", "Visualizzazione schede censimento con ordinamento su più colonne");

    await accessCensusSheetSection(page, reporter);
    await sortTableByMultipleColumns(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});