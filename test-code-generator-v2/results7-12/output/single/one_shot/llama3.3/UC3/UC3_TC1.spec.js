import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboard, openCensusSheetSection } from './UC3_TC1.functions.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

test("UC3_TC1 - Apertura interfaccia gestione schede censimento con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC1", "Apertura interfaccia gestione schede censimento con successo");

    await loginWithValidCredentials(page, null);
    await loginAndOpenDashboard(page, reporter);
    await openCensusSheetSection(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});