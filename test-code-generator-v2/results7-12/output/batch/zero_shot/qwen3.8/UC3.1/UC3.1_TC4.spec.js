import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithPagination, navigateBetweenPages } from './UC3.1_TC4.functions.js';

test.describe('UC3.1_TC4: Visualizzazione schede censimento con paginazione', () => {
  test('Visualizzazione schede censimento con paginazione', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC4", "Visualizzazione schede censimento con paginazione");

    await accessCensusSheetSectionWithPagination(page, reporter);
    await navigateBetweenPages(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});