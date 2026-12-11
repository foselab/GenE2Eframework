import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSection, verifySectionElements } from './UC3_TC4.functions.js';

test("UC3_TC4 - Verifica della presenza di tutti gli elementi nella sezione schede censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC4", "Verifica della presenza di tutti gli elementi nella sezione schede censimento");

    await loginAndOpenCensusSection(page, reporter);
    await verifySectionElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});