import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openUserMenu, repeatLanguageSelection, verifyLanguagePersisted } from './UC5_TC4.functions.js';

test("UC5_TC4 - Cambio lingua ripetuto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC4", "Cambio lingua ripetuto");
    await loginPrecondition(page, reporter);
    await openUserMenu(page, reporter);
    await repeatLanguageSelection(page, reporter);
    await verifyLanguagePersisted(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});