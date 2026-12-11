import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate } from '../UC3/UC3_TC1.functions.js';

import { openCensusSheetSection, navigateBetweenPages } from './UC3.1_TC4.functions.js';

test("UC3.1_TC4 - Visualizzazione schede censimento con paginazione", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC4", "Visualizzazione schede censimento con paginazione");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, reporter);
    await navigateBetweenPages(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});