import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  openCensusSheetSection,
  sortCensusSheetByColumn,
  scrollCensusSheetColumns
} from './UC3.1_TC1.functions.js';

test.describe('UC3.1_TC1: Visualizzazione schede censimento con dati validi e ordinamento', () => {
  test('Visualizzazione schede censimento con dati validi e ordinamento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");

    await openCensusSheetSection(page, reporter);
    await sortCensusSheetByColumn(page, reporter);
    await scrollCensusSheetColumns(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});
