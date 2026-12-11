import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openCensusSection, performUsabilityActions } from './UC3_TC5.functions.js';

test("UC3_TC5 - Test di usabilità della sezione schede censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC5", "Test di usabilità della sezione schede censimento");
    await loginPrecondition(page, reporter);
    await openCensusSection(page, reporter);
    await performUsabilityActions(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});