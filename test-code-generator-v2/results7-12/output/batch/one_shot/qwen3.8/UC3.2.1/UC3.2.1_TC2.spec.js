import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { insertNonExistentName, confirmSearchNoResults, verifyFeedbackMessage } from './UC3.2.1_TC2.functions.js';

test("UC3.2.1_TC2 - Ricerca scheda censimento con nome non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC2", "Ricerca scheda censimento con nome non esistente");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await insertNonExistentName(page, reporter);
    await confirmSearchNoResults(page, reporter);
    await verifyFeedbackMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});