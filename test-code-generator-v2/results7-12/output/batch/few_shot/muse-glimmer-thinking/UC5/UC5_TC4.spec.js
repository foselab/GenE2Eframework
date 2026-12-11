import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndClickUser, step2_repeatLanguageSelection, step3_verifyLanguagePersisted } from './UC5_TC4.functions.js';

test("UC5_TC4 - Cambio lingua ripetuto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC4", "Cambio lingua ripetuto");
    await step1_accessAndClickUser(page, reporter);
    await step2_repeatLanguageSelection(page, reporter);
    await step3_verifyLanguagePersisted(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});